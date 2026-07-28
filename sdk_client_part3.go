package sdk

import (
	"bufio"
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	"io"
	mrand "math/rand"
	"net/http"
	"strconv"
	"strings"
	"time"
)

// StreamCfg is the explicit-config form of Stream.
func StreamCfg(ctx context.Context, cfg *ClientConfig, method, path string, opts *RequestOpts) (<-chan SdkStreamEvent, <-chan error) {
	events := make(chan SdkStreamEvent, 16)
	errs := make(chan error, 1)
	go func() {
		defer close(events)
		defer close(errs)
		if opts == nil {
			opts = &RequestOpts{}
		}
		method = strings.ToUpper(method)
		var rawURL string
		if strings.HasPrefix(path, "http://") || strings.HasPrefix(path, "https://") {
			rawURL = path
		} else {
			rawURL = cfg.BaseURL + path
		}
		contentType := opts.ContentType
		if contentType == "" {
			contentType = "application/json"
		}
		bodyBytes, contentType, err := encodeBody(opts.Body, contentType)
		if err != nil {
			errs <- err
			return
		}
		query := opts.Query
		if query == nil {
			query = map[string]any{}
		}
		headers, err := buildHeaders(ctx, cfg, contentType, opts.Body != nil, query)
		if err != nil {
			errs <- err
			return
		}
		for k, v := range opts.Headers {
			headers[k] = v
		}
		headers["Accept"] = "text/event-stream"
		if len(query) > 0 {
			rawURL = appendQueryString(rawURL, query)
		}
		var bodyReader io.Reader
		if bodyBytes != nil {
			bodyReader = bytes.NewReader(bodyBytes)
		}
		req, err := http.NewRequestWithContext(ctx, method, rawURL, bodyReader)
		if err != nil {
			errs <- err
			return
		}
		for k, v := range headers {
			req.Header.Set(k, v)
		}
		resp, err := httpClient.Do(req)
		if err != nil {
			errs <- &SdkNetworkError{Cause: err}
			return
		}
		defer resp.Body.Close()
		if resp.StatusCode < 200 || resp.StatusCode >= 300 {
			body, _ := io.ReadAll(resp.Body)
			respHeaders := flattenHeaders(resp.Header)
			errs <- &SdkHttpError{
				StatusCode: resp.StatusCode,
				StatusText: resp.Status,
				Body:       body,
				Headers:    respHeaders,
				RequestID:  findRequestID(respHeaders),
			}
			return
		}
		reader := bufio.NewReader(resp.Body)
		var (
			eventName  string
			eventID    string
			eventRetry int
			dataLines  []string
		)
		flush := func() {
			if len(dataLines) == 0 {
				eventName = ""
				return
			}
			ev := SdkStreamEvent{
				Event: defaultEventName(eventName),
				Data:  strings.Join(dataLines, "\n"),
				ID:    eventID,
				Retry: eventRetry,
			}
			select {
			case <-ctx.Done():
			case events <- ev:
			}
			eventName = ""
			dataLines = nil
		}
		for {
			line, err := reader.ReadString('\n')
			if len(line) > 0 {
				trimmed := strings.TrimRight(line, "\r\n")
				if trimmed == "" {
					flush()
				} else {
					parseSseLine(trimmed, &eventName, &eventID, &eventRetry, &dataLines)
				}
			}
			if err == io.EOF {
				flush()
				return
			}
			if err != nil {
				errs <- &SdkNetworkError{Cause: err}
				return
			}
		}
	}()
	return events, errs
}

func defaultEventName(name string) string {
	if name == "" {
		return "message"
	}
	return name
}

func parseSseLine(line string, eventName, eventID *string, eventRetry *int, dataLines *[]string) {
	if strings.HasPrefix(line, ":") {
		return
	}
	colon := strings.IndexByte(line, ':')
	var field, value string
	if colon == -1 {
		field = line
	} else {
		field = line[:colon]
		value = line[colon+1:]
		if strings.HasPrefix(value, " ") {
			value = value[1:]
		}
	}
	switch field {
	case "event":
		*eventName = value
	case "data":
		*dataLines = append(*dataLines, value)
	case "id":
		*eventID = value
	case "retry":
		if n, err := strconv.Atoi(value); err == nil {
			*eventRetry = n
		}
	}
}

// StreamTyped wraps Stream and JSON-decodes each event's Data into T. Stops
// on the OpenAI/Anthropic-style `[DONE]` sentinel. Generated streaming
// methods call this so consumers iterate typed event payloads (not raw
// strings) on the returned channel.
func StreamTyped[T any](ctx context.Context, method, path string, opts *RequestOpts) (<-chan T, <-chan error) {
	return StreamTypedCfg[T](ctx, GetConfig(), method, path, opts)
}

// StreamTypedCfg is the explicit-config form of StreamTyped. Instance methods
// use it so their base URL, auth, timeout, and middleware configuration cannot
// silently fall back to the global client.
func StreamTypedCfg[T any](ctx context.Context, cfg *ClientConfig, method, path string, opts *RequestOpts) (<-chan T, <-chan error) {
	out := make(chan T, 16)
	errs := make(chan error, 1)
	go func() {
		defer close(out)
		defer close(errs)
		eventStream, errStream := StreamCfg(ctx, cfg, method, path, opts)
		for {
			select {
			case <-ctx.Done():
				return
			case ev, ok := <-eventStream:
				if !ok {
					return
				}
				if ev.Data == "[DONE]" {
					return
				}
				var typed T
				if err := json.Unmarshal([]byte(ev.Data), &typed); err != nil {
					errs <- err
					return
				}
				select {
				case <-ctx.Done():
					return
				case out <- typed:
				}
			case err, ok := <-errStream:
				if !ok {
					continue
				}
				if err != nil {
					errs <- err
					return
				}
			}
		}
	}()
	return out, errs
}

// WaitForConfig configures the WaitFor polling helper. Polling starts at
// Interval and doubles (with jitter) up to MaxInterval. If Timeout elapses
// before reaching a terminal state, WaitFor returns a SdkTimeoutError.
type WaitForConfig struct {
	Interval    time.Duration
	MaxInterval time.Duration
	Timeout     time.Duration
}

var defaultWaitFor = WaitForConfig{
	Interval:    1 * time.Second,
	MaxInterval: 30 * time.Second,
	Timeout:     10 * time.Minute,
}

// WaitForTerminal describes whether a poll has reached a final state. Failed
// resolves with a typed SdkNetworkError carrying the reason.
type WaitForTerminal struct {
	Done   bool
	Failed bool
	Reason string
}

// WaitFor polls a long-running operation until terminal. The caller supplies
// a poll function (typically a Get<X> method) and a predicate that classifies
// each result. Returns the final result, or an error on timeout/failure.
func WaitFor[T any](ctx context.Context, poll func(context.Context) (T, error), isTerminal func(T) WaitForTerminal, cfg *WaitForConfig) (T, error) {
	var zero T
	c := defaultWaitFor
	if cfg != nil {
		if cfg.Interval > 0 {
			c.Interval = cfg.Interval
		}
		if cfg.MaxInterval > 0 {
			c.MaxInterval = cfg.MaxInterval
		}
		if cfg.Timeout > 0 {
			c.Timeout = cfg.Timeout
		}
	}
	deadline := time.Now().Add(c.Timeout)
	interval := c.Interval
	for {
		select {
		case <-ctx.Done():
			return zero, &SdkNetworkError{Cause: ctx.Err()}
		default:
		}
		result, err := poll(ctx)
		if err != nil {
			return zero, err
		}
		state := isTerminal(result)
		if state.Done {
			if state.Failed {
				return zero, &SdkNetworkError{Cause: fmt.Errorf("operation failed: %s", state.Reason)}
			}
			return result, nil
		}
		if time.Now().After(deadline) {
			return zero, &SdkTimeoutError{Elapsed: c.Timeout}
		}
		jitter := time.Duration(mrand.Int63n(int64(c.Interval)))
		wait := interval + jitter
		if wait > c.MaxInterval {
			wait = c.MaxInterval
		}
		waitOrCancel(ctx, wait)
		interval *= 2
		if interval > c.MaxInterval {
			interval = c.MaxInterval
		}
	}
}

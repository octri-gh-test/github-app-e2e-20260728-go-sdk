"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Paginator = void 0;
exports.toWire = toWire;
exports.fromWire = fromWire;
exports.configureClient = configureClient;
exports.getClientConfig = getClientConfig;
exports.addBreadcrumb = addBreadcrumb;
exports.clearBreadcrumbs = clearBreadcrumbs;
exports.setUser = setUser;
exports.setLoggingConsent = setLoggingConsent;
exports.setLoggingConfig = setLoggingConfig;
exports.getLoggingConfig = getLoggingConfig;
exports.sdkRequest = sdkRequest;
exports.sdkStream = sdkStream;
exports.waitFor = waitFor;
const errors_1 = require("./errors");
const wire_1 = require("./wire");
/**
 * Translates a value between the idiomatic SDK shape and the wire shape.
 * `toWire` renames SDK keys → wire keys; `fromWire` renames wire keys → SDK
 * keys. Recurses into nested models and arrays; values whose type has no
 * registered schema (primitives, unions, free-form objects) pass through
 * untouched, as do models whose keys already match on both sides.
 */
function remapWire(value, typeName, direction) {
    const schema = wire_1.wireSchemas[typeName];
    if (value == null || !schema)
        return value;
    if (Array.isArray(value))
        return value.map((item) => remapWire(item, typeName, direction));
    if (typeof value !== "object")
        return value;
    const source = value;
    const out = {};
    for (const [sdkKey, field] of Object.entries(schema)) {
        if (direction === "toWire") {
            // Accept values keyed by the idiomatic name or already by the wire name,
            // so callers may pass model-shaped or wire-shaped objects.
            const from = sdkKey in source ? sdkKey : field.wire;
            if (!(from in source))
                continue;
            out[field.wire] = field.type ? remapWire(source[from], field.type, direction) : source[from];
        }
        else {
            if (!(field.wire in source))
                continue;
            out[sdkKey] = field.type ? remapWire(source[field.wire], field.type, direction) : source[field.wire];
        }
    }
    return out;
}
/** Renames a request payload's keys from idiomatic SDK names to wire names. */
function toWire(value, typeName) {
    return remapWire(value, typeName, "toWire");
}
/** Renames a response payload's keys from wire names to idiomatic SDK names. */
function fromWire(value, typeName) {
    return remapWire(value, typeName, "fromWire");
}
const DEFAULT_RETRY = {
    maxAttempts: 3,
    retryOn: [408, 425, 429, 500, 502, 503, 504],
    backoffMs: 500,
    maxBackoffMs: 8000,
};
const DEFAULT_IDEMPOTENCY = {
    enabled: true,
    headerName: "Idempotency-Key",
    methods: ["POST", "PATCH"],
};
// Baked monitoring telemetry. `enabled` is false at rest — the endpoint is
// pre-wired, but nothing is sent until the consumer opts in (see setLoggingConfig).
const DEFAULT_LOGGING = { "enabled": false };
const DEFAULT_TIMEOUT_MS = 30000;
const IDEMPOTENT_METHODS = new Set(["GET", "HEAD", "PUT", "DELETE", "OPTIONS"]);
// POSTs/PATCHes are not safe to blindly retry on 5xx; only the explicit
// "back off and try again" statuses are safe across all methods.
const ALWAYS_RETRYABLE_STATUSES = new Set([429, 503]);
const REQUEST_ID_HEADERS = ["x-request-id", "openai-request-id", "x-amzn-requestid"];
let clientConfig = { baseUrl: "https://sandbox-api.paddle.com" };
function configureClient(config) {
    clientConfig = mergeConfig(clientConfig, config ?? {});
    return clientConfig;
}
function getClientConfig() {
    return clientConfig;
}
// ── Breadcrumbs + consent-gated context ────────────────────────────────────────
// The SDK keeps a rolling buffer of breadcrumbs (its own HTTP calls, plus
// anything the app records via addBreadcrumb) and, when the end user has granted
// consent, attaches the user + device/page context to each reported error.
const DEFAULT_MAX_BREADCRUMBS = 30;
let breadcrumbs = [];
/** Records a breadcrumb (navigation, click, log line, …) into the rolling buffer. */
function addBreadcrumb(crumb) {
    const max = clientConfig.logging?.maxBreadcrumbs ?? DEFAULT_MAX_BREADCRUMBS;
    breadcrumbs.push({ timestamp: new Date().toISOString(), ...crumb });
    if (breadcrumbs.length > max)
        breadcrumbs = breadcrumbs.slice(-max);
}
/** Clears the breadcrumb buffer (e.g. on logout or route change). */
function clearBreadcrumbs() {
    breadcrumbs = [];
}
/** Sets the user attached to reported errors (only sent once consent is granted). */
function setUser(user) {
    clientConfig = mergeConfig(clientConfig, { logging: { user } });
}
/** Grants/revokes GDPR consent for sending the user + device/page context + breadcrumbs. */
function setLoggingConsent(consent) {
    clientConfig = mergeConfig(clientConfig, { logging: { consent } });
}
/**
 * Turns SDK logging on and configures it in one call.
 *
 * Logging is OFF by default — this SDK reports nothing until you ask it to.
 * There are exactly two ways to turn it on:
 *
 *   configureClient({ logging: { enabled: true } });   // at init
 *   setLoggingConfig({ environment: "production" });   // any time after
 *
 * The reporting endpoint is already baked in, so an empty call is enough:
 *
 *   setLoggingConfig({});
 *
 * Pass `{ enabled: false }` to turn logging back off. Any other field (endpoint,
 * apiKey, environment, release, tags, …) is merged over the current config.
 */
function setLoggingConfig(config) {
    // Opting in IS the point of this call, so `enabled` defaults to true here —
    // but an explicit `enabled: false` still wins, making this the off switch too.
    clientConfig = mergeConfig(clientConfig, {
        logging: { enabled: true, ...config },
    });
}
/** The logging config currently in effect (baked defaults + any overrides). */
function getLoggingConfig() {
    return { ...DEFAULT_LOGGING, ...(clientConfig.logging ?? {}) };
}
// Captures device/page context — browser-safe (guarded for non-DOM runtimes).
// `globalThis` is cast through `unknown` so this compiles whether or not the
// consumer's tsconfig includes the DOM lib.
function captureContext() {
    const g = globalThis;
    const ctx = {};
    if (g.navigator !== undefined) {
        ctx.device = {
            userAgent: g.navigator.userAgent,
            language: g.navigator.language,
            online: g.navigator.onLine,
            ...(g.screen !== undefined ? { screen: `${g.screen.width}x${g.screen.height}` } : {}),
        };
    }
    if (g.location !== undefined || g.document !== undefined) {
        ctx.page = {
            ...(g.location?.href !== undefined ? { url: g.location.href } : {}),
            ...(g.document?.referrer !== undefined && g.document.referrer !== "" ? { referrer: g.document.referrer } : {}),
            ...(g.document?.title !== undefined ? { title: g.document.title } : {}),
        };
    }
    return ctx;
}
async function sdkRequest(options) {
    const config = options.config ?? clientConfig;
    // Retry/timeout layering: client defaults → config policy → per-call override
    // (the generator emits `options.retry` / `options.timeoutMs` for operations
    // with method-specific reliability settings).
    const retry = { ...DEFAULT_RETRY, ...(config.retry ?? {}), ...(options.retry ?? {}) };
    const idempotency = { ...DEFAULT_IDEMPOTENCY, ...(config.idempotency ?? {}) };
    const timeoutMs = options.timeoutMs ?? config.timeoutMs ?? DEFAULT_TIMEOUT_MS;
    const method = options.method.toUpperCase();
    const contentType = options.contentType ?? "application/json";
    const userMiddleware = config.middleware ?? [];
    const dispatch = composeMiddleware(userMiddleware, coreTransport);
    // Idempotency key is generated once and reused across retries so the server
    // can deduplicate. Per-call overrides: `string` sets a specific key, `null`
    // suppresses, `undefined` falls back to config policy.
    let idempotencyKey = options.idempotencyKey;
    if (idempotencyKey === undefined && idempotency.enabled && idempotency.methods.includes(method)) {
        idempotencyKey = generateIdempotencyKey();
    }
    // One trace per logical request (reused across retries). Propagated as the W3C
    // `traceparent` header so the backend's Octri package can link its server-side
    // error to this client error under the same trace id.
    const trace = { traceId: generateTraceId(), spanId: generateSpanId() };
    // Start of the client span — reported once the request settles so the
    // dashboard can draw the request waterfall (this client span is the root; the
    // backend's Octri package reports its server span as a child of it).
    const spanStart = new Date().toISOString();
    for (let attempt = 1; attempt <= retry.maxAttempts; attempt += 1) {
        const headers = { ...(config.auth?.headers ?? {}), ...(options.headers ?? {}) };
        const extraQuery = {};
        await applyAuth(config, headers, extraQuery);
        // For multipart, the runtime sets Content-Type (with the boundary) itself.
        if (options.body !== undefined && !contentType.startsWith("multipart/form-data")) {
            headers["Content-Type"] = contentType;
        }
        if (idempotencyKey)
            headers[idempotency.headerName] = idempotencyKey;
        headers["traceparent"] = `00-${trace.traceId}-${trace.spanId}-01`;
        const url = buildUrl(config.baseUrl ?? "", options.path, options.query, extraQuery);
        const body = serializeBody(options.body, contentType);
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), timeoutMs);
        const request = {
            method,
            url,
            headers,
            body,
            operationId: options.operationId,
            attempt,
            signal: controller.signal,
            meta: {},
        };
        try {
            const result = await dispatch(request);
            clearTimeout(timer);
            if (result.statusCode >= 200 && result.statusCode < 300) {
                const typed = result;
                addBreadcrumb({ type: "http", category: "http", level: "info", data: { method: options.method, url: options.path, status_code: result.statusCode } });
                logSpan(options, config, trace, spanStart, "ok");
                config.onResponse?.(typed);
                return typed;
            }
            if (attempt < retry.maxAttempts && shouldRetryStatus(method, result.statusCode, retry.retryOn)) {
                await sleep(computeBackoff(retry, attempt, result.headers["retry-after"] ?? null));
                continue;
            }
            const httpError = new errors_1.SdkHttpError(result.statusCode, "", result.data, result.headers, result.requestId);
            logSpan(options, config, trace, spanStart, "error");
            await logError(httpError, options, config, trace);
            addBreadcrumb({ type: "http", category: "http", level: "error", data: { method: options.method, url: options.path, status_code: result.statusCode } });
            throw httpError;
        }
        catch (error) {
            clearTimeout(timer);
            if (error instanceof errors_1.SdkHttpError)
                throw error;
            const wrapped = error instanceof Error && error.name === "AbortError"
                ? new errors_1.SdkTimeoutError(timeoutMs)
                : error instanceof errors_1.SdkNetworkError || error instanceof errors_1.SdkTimeoutError
                    ? error
                    : new errors_1.SdkNetworkError(error);
            if (attempt < retry.maxAttempts) {
                await sleep(computeBackoff(retry, attempt, null));
                continue;
            }
            logSpan(options, config, trace, spanStart, "error");
            await logError(wrapped, options, config, trace);
            addBreadcrumb({ type: "http", category: "http", level: "error", data: { method: options.method, url: options.path } });
            throw wrapped;
        }
    }
    // The loop body always returns or throws; this line is reachable only if
    // maxAttempts is misconfigured to 0.
    throw new errors_1.SdkNetworkError(new Error(`Request '${options.operationId}' produced no attempts`));
}
/**
 * Composes a middleware chain into a single dispatch function. The first
 * middleware in `stack` is the outermost; `terminal` is the innermost call
 * (the actual HTTP transport).
 */
function composeMiddleware(stack, terminal) {
    if (stack.length === 0)
        return terminal;
    return stack.reduceRight((next, mw) => (req) => mw(req, next), terminal);
}
/**
 * Innermost dispatch: performs the actual `fetch` and assembles an
 * `SdkResponse`. Non-2xx responses are returned as-is so middleware can
 * inspect or transform them; only network/abort errors throw.
 */
async function coreTransport(request) {
    const startedAt = Date.now();
    const response = await fetch(request.url, {
        method: request.method,
        headers: request.headers,
        body: request.body,
        signal: request.signal,
    });
    const respHeaders = collectHeaders(response);
    const requestId = findRequestId(respHeaders);
    const data = await parseResponseBody(response);
    return {
        data,
        statusCode: response.status,
        headers: respHeaders,
        requestId,
        latencyMs: Date.now() - startedAt,
        attempt: request.attempt,
    };
}
function generateIdempotencyKey() {
    // crypto.randomUUID is available in Node 19+, modern browsers, Deno, Bun,
    // and Cloudflare Workers. Fall back to a Math.random UUID v4 for older
    // runtimes — sufficient for client-side idempotency keys (server uniqueness
    // is the actual guarantee).
    const g = globalThis;
    if (g.crypto?.randomUUID)
        return g.crypto.randomUUID();
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
        const r = (Math.random() * 16) | 0;
        const v = c === "x" ? r : (r & 0x3) | 0x8;
        return v.toString(16);
    });
}
function randomHex(bytes) {
    const g = globalThis;
    const arr = new Uint8Array(bytes);
    if (g.crypto?.getRandomValues) {
        g.crypto.getRandomValues(arr);
    }
    else {
        for (let i = 0; i < bytes; i += 1)
            arr[i] = (Math.random() * 256) | 0;
    }
    return Array.from(arr, (b) => b.toString(16).padStart(2, "0")).join("");
}
// W3C trace-context ids: a 16-byte trace id + an 8-byte span id (lowercase hex).
// The trace id correlates this request's client error with the server error the
// backend's Octri package reports for the same request.
function generateTraceId() {
    return randomHex(16);
}
function generateSpanId() {
    return randomHex(8);
}
function mergeConfig(base, overrides) {
    // `middleware` is replaced wholesale, not concatenated — concatenation would
    // make it impossible to remove a middleware once added. Callers wanting to
    // append should spread: `middleware: [...getClientConfig().middleware ?? [], myMw]`.
    return {
        ...base,
        ...overrides,
        auth: { ...(base.auth ?? {}), ...(overrides.auth ?? {}) },
        retry: { ...(base.retry ?? {}), ...(overrides.retry ?? {}) },
        idempotency: { ...(base.idempotency ?? {}), ...(overrides.idempotency ?? {}) },
        logging: { ...(base.logging ?? {}), ...(overrides.logging ?? {}) },
    };
}
function buildUrl(baseUrl, path, query, extraQuery) {
    const params = new URLSearchParams();
    if (query) {
        for (const [key, value] of Object.entries(query)) {
            if (value === undefined || value === null)
                continue;
            if (Array.isArray(value)) {
                for (const item of value) {
                    if (item === undefined || item === null)
                        continue;
                    params.append(key, formatQueryValue(item));
                }
            }
            else if (typeof value === "object") {
                params.append(key, JSON.stringify(value));
            }
            else {
                params.append(key, formatQueryValue(value));
            }
        }
    }
    for (const [key, value] of Object.entries(extraQuery)) {
        params.set(key, value);
    }
    // Absolute URLs (used by url-style pagination follow links) bypass baseUrl.
    const isAbsolute = /^https?:\/\//i.test(path);
    const root = isAbsolute ? path : `${baseUrl}${path}`;
    const qs = params.toString();
    if (!qs)
        return root;
    return root.includes("?") ? `${root}&${qs}` : `${root}?${qs}`;
}
function formatQueryValue(value) {
    if (value instanceof Date)
        return value.toISOString();
    return String(value);
}
/**
 * Reads the configured auth and applies each declared scheme. Auth fields the
 * caller didn't populate are silently skipped — callers only need to set the
 * schemes they actually use.
 */
async function applyAuth(config, headers, query) {
    const auth = config.auth;
    if (!auth)
        return;
    if (auth.bearer)
        headers["Authorization"] = "Bearer " + auth.bearer;
    if (auth.bearerAuth)
        headers["Authorization"] = "Bearer " + auth.bearerAuth;
}
function serializeBody(body, contentType) {
    if (body === undefined)
        return undefined;
    if (contentType === "application/json")
        return JSON.stringify(body);
    // multipart/form-data: build a FormData from the field map. Blob/File values
    // become file parts; everything else is appended as a string. The runtime
    // sets the Content-Type (with boundary), so the header isn't set manually.
    if (contentType.startsWith("multipart/form-data") && body !== null && typeof body === "object" && !(body instanceof FormData)) {
        const form = new FormData();
        for (const [key, value] of Object.entries(body)) {
            if (value === undefined || value === null)
                continue;
            form.append(key, value instanceof Blob ? value : String(value));
        }
        return form;
    }
    return body;
}
function collectHeaders(response) {
    const out = {};
    response.headers.forEach((value, key) => { out[key.toLowerCase()] = value; });
    return out;
}
function findRequestId(headers) {
    for (const name of REQUEST_ID_HEADERS) {
        if (headers[name])
            return headers[name];
    }
    return null;
}
async function parseResponseBody(response) {
    const contentType = response.headers.get("Content-Type") ?? "";
    if (contentType.includes("application/json")) {
        const text = await response.text();
        return text ? JSON.parse(text) : null;
    }
    if (contentType.startsWith("text/"))
        return response.text();
    if (response.status === 204 || response.status === 205)
        return null;
    return response.blob();
}
function shouldRetryStatus(method, status, retryOn) {
    if (!retryOn.includes(status))
        return false;
    if (IDEMPOTENT_METHODS.has(method))
        return true;
    return ALWAYS_RETRYABLE_STATUSES.has(status);
}
function computeBackoff(retry, attempt, retryAfter) {
    if (retryAfter) {
        const seconds = Number(retryAfter);
        if (!Number.isNaN(seconds) && seconds > 0) {
            return Math.min(seconds * 1000, retry.maxBackoffMs);
        }
        const date = Date.parse(retryAfter);
        if (!Number.isNaN(date)) {
            return Math.min(Math.max(date - Date.now(), 0), retry.maxBackoffMs);
        }
    }
    const exponential = retry.backoffMs * 2 ** (attempt - 1);
    const jitter = Math.random() * retry.backoffMs;
    return Math.min(exponential + jitter, retry.maxBackoffMs);
}
function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}
/**
 * Opens an SSE stream and yields parsed events. Bypasses the retry loop and
 * idempotency layer — streaming connections are long-lived and reconnect is
 * the consumer's responsibility. Auth is applied normally; user middleware
 * is not invoked because the response body is consumed incrementally.
 */
async function* sdkStream(options) {
    const config = options.config ?? clientConfig;
    const method = options.method.toUpperCase();
    const headers = { ...(config.auth?.headers ?? {}) };
    const extraQuery = {};
    await applyAuth(config, headers, extraQuery);
    if (options.body !== undefined) {
        headers["Content-Type"] = options.contentType ?? "application/json";
    }
    headers["Accept"] = "text/event-stream";
    const url = buildUrl(config.baseUrl ?? "", options.path, options.query, extraQuery);
    const body = serializeBody(options.body, options.contentType ?? "application/json");
    const response = await fetch(url, { method, headers, body, signal: options.signal });
    if (!response.ok || !response.body) {
        const respHeaders = collectHeaders(response);
        const requestId = findRequestId(respHeaders);
        const errBody = await parseResponseBody(response).catch(() => null);
        throw new errors_1.SdkHttpError(response.status, response.statusText, errBody, respHeaders, requestId);
    }
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let eventName = null;
    let eventId = null;
    let eventRetry = null;
    let dataLines = [];
    const flush = () => {
        if (dataLines.length === 0) {
            eventName = null;
            return null;
        }
        const raw = dataLines.join("\n");
        let parsed = raw;
        const trimmed = raw.trim();
        if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
            try {
                parsed = JSON.parse(raw);
            }
            catch {
                parsed = raw;
            }
        }
        const ev = {
            event: eventName ?? "message",
            data: parsed,
            id: eventId,
            retry: eventRetry,
        };
        eventName = null;
        dataLines = [];
        return ev;
    };
    try {
        while (true) {
            const { done, value } = await reader.read();
            if (done) {
                if (buffer.length > 0) {
                    // Process any final trailing line.
                    processSseLine(buffer, dataLines, (name) => { eventName = name; }, (id) => { eventId = id; }, (r) => { eventRetry = r; });
                    buffer = "";
                }
                const final = flush();
                if (final)
                    yield final;
                return;
            }
            buffer += decoder.decode(value, { stream: true });
            // SSE spec: events are separated by blank lines; lines are separated by
            // \r\n, \r, or \n. Split on any of those, keep the trailing partial.
            const lines = buffer.split(/\r\n|\r|\n/);
            buffer = lines.pop() ?? "";
            for (const line of lines) {
                if (line === "") {
                    const ev = flush();
                    if (ev)
                        yield ev;
                }
                else {
                    processSseLine(line, dataLines, (name) => { eventName = name; }, (id) => { eventId = id; }, (r) => { eventRetry = r; });
                }
            }
        }
    }
    finally {
        try {
            reader.releaseLock();
        }
        catch { /* already released */ }
    }
}
function processSseLine(line, dataLines, setEvent, setId, setRetry) {
    if (line.startsWith(":"))
        return; // comment
    const colon = line.indexOf(":");
    const field = colon === -1 ? line : line.slice(0, colon);
    let value = colon === -1 ? "" : line.slice(colon + 1);
    if (value.startsWith(" "))
        value = value.slice(1);
    switch (field) {
        case "event":
            setEvent(value);
            return;
        case "data":
            dataLines.push(value);
            return;
        case "id":
            setId(value);
            return;
        case "retry": {
            const n = Number.parseInt(value, 10);
            if (!Number.isNaN(n))
                setRetry(n);
            return;
        }
    }
}
const DEFAULT_WAIT_FOR = {
    intervalMs: 1_000,
    maxIntervalMs: 30_000,
    timeoutMs: 600_000,
};
/**
 * Polls a long-running operation until it reaches a terminal state. The
 * generator emits the underlying poll function and a terminality predicate;
 * `waitFor` handles the backoff loop, cancellation, and timeout.
 *
 * Throws `SdkTimeoutError` on deadline; rethrows whatever `poll` throws.
 */
async function waitFor(poll, isTerminal, config) {
    const cfg = { ...DEFAULT_WAIT_FOR, ...(config ?? {}) };
    const deadline = Date.now() + cfg.timeoutMs;
    let interval = cfg.intervalMs;
    while (true) {
        if (config?.signal?.aborted) {
            throw new errors_1.SdkNetworkError(new Error("waitFor aborted"));
        }
        const result = await poll();
        const state = isTerminal(result);
        if (state.done) {
            if (state.failed) {
                throw new errors_1.SdkNetworkError(new Error(`Operation failed: ${state.reason ?? "unknown"}`));
            }
            return result;
        }
        if (Date.now() >= deadline) {
            throw new errors_1.SdkTimeoutError(cfg.timeoutMs);
        }
        const jitter = Math.random() * cfg.intervalMs;
        await sleep(Math.min(interval + jitter, cfg.maxIntervalMs));
        interval = Math.min(interval * 2, cfg.maxIntervalMs);
    }
}
// Reports the client span for a settled request (fire-and-forget). Spans share
// the request's `traceId`; this client span is the root, and the backend's Octri
// package reports its server span as a child (via the propagated `traceparent`),
// so the dashboard can draw the request waterfall.
function logSpan(options, config, trace, startTime, status) {
    const logging = { ...DEFAULT_LOGGING, ...(config.logging ?? {}) };
    if (!logging.enabled || !logging.endpoint)
        return;
    const tracesUrl = logging.endpoint.replace(/\/ingest\/?$/, "/traces");
    const span = {
        traceId: trace.traceId,
        spanId: trace.spanId,
        name: `${options.method.toUpperCase()} ${options.path}`,
        service: "client",
        operationId: options.operationId,
        startTime,
        endTime: new Date().toISOString(),
        status,
    };
    if (logging.environment)
        span.environment = logging.environment;
    void fetch(tracesUrl, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            ...(logging.apiKey ? { Authorization: `Bearer ${logging.apiKey}` } : {}),
        },
        body: JSON.stringify(span),
    }).catch(() => {
        // Span reporting must never affect the request.
    });
}
async function logError(error, options, config, trace) {
    const logging = { ...DEFAULT_LOGGING, ...(config.logging ?? {}) };
    if (!logging.enabled || !logging.endpoint)
        return;
    // eventId lets the monitoring backend deduplicate retried deliveries; the rest
    // are enrichment fields it understands (level, stack, user/tags, etc.).
    const payload = {
        eventId: generateIdempotencyKey(),
        timestamp: new Date().toISOString(),
        level: "error",
        operationId: options.operationId,
        method: options.method,
        path: options.path,
        error: { name: error.name, message: error.message, stack: error.stack },
    };
    // Trace context — links this client error to the backend's server error.
    if (trace) {
        payload.traceId = trace.traceId;
        payload.spanId = trace.spanId;
    }
    if (error instanceof errors_1.SdkHttpError) {
        payload.statusCode = error.statusCode;
    }
    if (error.requestId)
        payload.requestId = error.requestId;
    if (logging.environment)
        payload.environment = logging.environment;
    if (logging.release)
        payload.release = logging.release;
    if (logging.tags)
        payload.tags = logging.tags;
    // Personal data — the user, device/page context, and breadcrumbs — is only
    // sent once the end user has granted consent (GDPR-safe by default).
    if (logging.consent === true) {
        if (logging.user)
            payload.user = logging.user;
        const ctx = captureContext();
        if (Object.keys(ctx).length > 0)
            payload.context = ctx;
        if (breadcrumbs.length > 0)
            payload.breadcrumbs = breadcrumbs.slice();
    }
    try {
        await fetch(logging.endpoint, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                ...(logging.apiKey ? { Authorization: `Bearer ${logging.apiKey}` } : {}),
            },
            body: JSON.stringify(payload),
        });
    }
    catch {
        // Logging failures must never mask the originating error.
    }
}
/**
 * Returned by paginated SDK methods when the generator emits in `paginator`
 * style. Supports lazy async iteration via `for await`, manual page navigation
 * via `nextPage()` / `previousPage()`, and collection via `toArray()`.
 *
 * Only the state fields relevant to the pagination type are populated at
 * runtime — `currentCursor` for cursor pagination, `currentOffset` / `total`
 * for offset, `currentPage` / `totalPages` for page-number, and `nextUrl` /
 * `previousUrl` for url-style follow links.
 */
class Paginator {
    hasMore = true;
    currentCursor;
    currentOffset;
    total;
    currentPage;
    totalPages;
    nextUrl;
    previousUrl;
    _fetchNext;
    _fetchPrev;
    constructor(opts) {
        if (opts.initialState)
            Object.assign(this, opts.initialState);
        this._fetchNext = opts.fetchNext;
        this._fetchPrev = opts.fetchPrev ?? null;
    }
    async nextPage() {
        if (!this.hasMore)
            return [];
        return await this._fetchNext(this);
    }
    async previousPage() {
        if (!this._fetchPrev)
            return null;
        return await this._fetchPrev(this);
    }
    async *[Symbol.asyncIterator]() {
        while (this.hasMore) {
            const items = await this.nextPage();
            if (items.length === 0)
                break;
            for (const item of items)
                yield item;
        }
    }
    async toArray() {
        const all = [];
        for await (const item of this)
            all.push(item);
        return all;
    }
}
exports.Paginator = Paginator;

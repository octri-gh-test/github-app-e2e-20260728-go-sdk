# Test API Go SDK

A minimal test API for spec ingestion pipeline tests

> Package `github.com/github_app_e2e_go/sdk` · Version `1.1.0` · 3 operations

## Installation

```sh
# In the consumer module
go mod edit -replace=github.com/github_app_e2e_go/sdk=/path/to/generated-sdk
go get github.com/github_app_e2e_go/sdk

# After this version is published
go get github.com/github_app_e2e_go/sdk@v1.1.0
```

## Quickstart

The example calls `listUsers` (GET `/users`), a low-friction operation that requires no request arguments.

```go
package main

import (
	"context"
	"fmt"
	"os"

	sdk "github.com/github_app_e2e_go/sdk"
)

func main() {
	ctx := context.Background()
	config := sdk.ClientConfig{
		BaseURL: "https://api.example.test",
		Auth: &sdk.ClientAuthConfig{Bearer: os.Getenv("API_TOKEN")},
	}
	sdk.Configure(&config)
	result, err := sdk.ListUsers(ctx)
	if err != nil {
		panic(err)
	}
	fmt.Printf("%+v\n", result)
}
```

## Authentication

Keep credentials outside source control. The quickstart reads them from the environment and the client applies them to every request.

| Scheme | ClientAuthConfig field | Sent as |
| --- | --- | --- |
| SDK Studio bearer token | `Bearer` | `Authorization: Bearer <token>` |

## Client behavior

- Base URL: `https://api.example.test`.
- Transport: net/http.
- Timeout: 30,000 ms per attempt.
- Retries: up to 3 attempts for status codes `408`, `425`, `429`, `500`, `502`, `503`, `504`, with 500–8,000 ms backoff.
- Idempotency: enabled for `POST`, `PATCH` using `Idempotency-Key`.
- Error telemetry is disabled by default, even when a reporting endpoint is baked into the build. Consumers must opt in explicitly.

High-level operation methods return the typed response body directly. The low-level request layer returns an `SdkResponse<T>` envelope containing data, status, headers, request ID, latency, and attempt count.

## Errors and response metadata

All failure paths use a small, predictable hierarchy:

| Error | Meaning |
| --- | --- |
| `SdkValidationError` | A request argument failed an OpenAPI constraint before network I/O. |
| `SdkHttpError` | The server returned a non-2xx response. |
| `SdkNetworkError` | DNS, connection, TLS, or socket failure. |
| `SdkTimeoutError` | The configured per-attempt timeout elapsed. |

HTTP errors expose `StatusCode`, the response body and headers, plus `RequestID` when the server supplies one. Preserve the request ID in support logs; it is the fastest way to correlate a failed SDK call with server-side traces.

## Project layout and API discovery

- Operation implementations are grouped under root-level namespace `.go` files.
- This specification declares no reusable component models.
- Component schemas can choose a nested model folder with `x-octri-sdk-tags: ["Billing/Invoices"]`; the first tag owns the model and `/` creates nesting.
- [`sdk-manifest.json`](sdk-manifest.json) is the language-neutral public API index: operations, request/response modes, model properties, enum values, and generation settings.
- Public barrel/module exports are the compatibility boundary. Import public model names from those exports; internal domain filenames may evolve without changing model names.

<!-- sdk-studio-mock-tests -->
## Local mock-server tests

Generated SDK includes schema-derived, zero-dependency mock server and network
contract suite. Node.js 20+ required. Contract probes use authored response
examples only; schema-synthesized routes remain available to the local server.

`./scripts/mock --port 4010` starts server. `./scripts/test` runs mock contract
suite, then native SDK tests. A zero-authored-example contract run succeeds with
an explicit zero-test summary; mismatches in authored examples still fail.

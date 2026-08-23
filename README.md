# Paddle API TypeScript SDK

Paddle Billing is a complete subscription and recurring revenue management platform, designed for modern SaaS businesses. It helps you increase your revenue, retain customers, and scale your operations.

The Paddle API lets you create, read, and update information in your Paddle Billing system. You can use it to integrate Paddle with your app or third-party solutions.

See https://developer.paddle.com/ to learn more.

> Package `paddle-api` · Version `1.3.0` · 99 operations

## Installation

```sh
# In the consumer project
npm install /path/to/generated-sdk

# After this version is published
npm install paddle-api@1.3.0
```

## Quickstart

The example calls `getIpAddresses` (GET `/ips`), a low-friction operation that requires no request arguments.

```ts
import { configureClient, ips } from "paddle-api";

async function main() {
  configureClient({
    baseUrl: "https://sandbox-api.paddle.com",
    auth: { bearer: process.env.API_TOKEN! },
  });
  const result = await ips.getAddresses();
  console.log(result);
}

main().catch(console.error);
```

## Authentication

Keep credentials outside source control. The quickstart reads them from the environment and the client applies them to every request.

| Scheme | ClientAuth field | Sent as |
| --- | --- | --- |
| SDK Studio bearer token | `bearer` | `Authorization: Bearer <token>` |
| BearerAuth | `bearerAuth` | `Authorization: Bearer …` |

## Client behavior

- Base URL: `https://sandbox-api.paddle.com`.
- Transport: Fetch API.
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

HTTP errors expose `statusCode`, the response body and headers, plus `requestId` when the server supplies one. Preserve the request ID in support logs; it is the fastest way to correlate a failed SDK call with server-side traces.

## Project layout and API discovery

- Operation implementations are grouped under `src/methods/`.
- 519 component models are split by API domain under `src/types/<domain>.ts` or `src/types/<tag path>/models.ts`, re-exported by `src/types/index.ts` and the package root.
- Component schemas can choose a nested model folder with `x-octri-sdk-tags: ["Billing/Invoices"]`; the first tag owns the model and `/` creates nesting.
- [`sdk-manifest.json`](sdk-manifest.json) is the machine-readable operation index: method, path, namespace, parameters, streaming flag, and SDK version.
- Public barrel/module exports are the compatibility boundary. Import public model names from those exports; internal domain filenames may evolve without changing model names.

## Links

- [API documentation](https://developer.paddle.com/)
- [Support](https://developer.paddle.com)
- [Terms of service](https://www.paddle.com/legal/terms)
- [Paddle Market Ltd.](https://www.paddle.com/legal/terms)

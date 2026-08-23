import { SdkHttpError, SdkNetworkError, SdkTimeoutError } from "./errors";
import { wireSchemas } from "./wire";

export interface SdkResponse<T> {
  data: T;
  statusCode: number;
  headers: Readonly<Record<string, string>>;
  requestId: string | null;
  latencyMs: number;
  attempt: number;
}

// ── Wire-format remapping ───────────────────────────────────────────────────
// Model properties are exposed under idiomatic camelCase names, but the API
// speaks the exact field names from the spec (e.g. `display-name`). These
// helpers translate payloads across that boundary — `toWire` before a request,
// `fromWire` after a response — driven by the per-model field maps in `./wire`.

/**
 * Runtime descriptor for one model field. `wire` is the JSON key as it appears
 * on the wire; `type` names a nested model whose own schema drives recursion.
 * Arrays are detected at runtime, so a field holding `Type[]` still uses
 * `{ type: "Type" }`.
 */
export interface WireField {
  wire: string;
  type?: string;
}
export type WireSchema = Record<string, WireField>;

/**
 * Translates a value between the idiomatic SDK shape and the wire shape.
 * `toWire` renames SDK keys → wire keys; `fromWire` renames wire keys → SDK
 * keys. Recurses into nested models and arrays; values whose type has no
 * registered schema (primitives, unions, free-form objects) pass through
 * untouched, as do models whose keys already match on both sides.
 */
function remapWire(value: unknown, typeName: string, direction: "toWire" | "fromWire"): unknown {
  const schema = wireSchemas[typeName];
  if (value == null || !schema) return value;
  if (Array.isArray(value)) return value.map((item) => remapWire(item, typeName, direction));
  if (typeof value !== "object") return value;

  const source = value as Record<string, unknown>;
  const out: Record<string, unknown> = {};
  for (const [sdkKey, field] of Object.entries(schema)) {
    if (direction === "toWire") {
      // Accept values keyed by the idiomatic name or already by the wire name,
      // so callers may pass model-shaped or wire-shaped objects.
      const from = sdkKey in source ? sdkKey : field.wire;
      if (!(from in source)) continue;
      out[field.wire] = field.type ? remapWire(source[from], field.type, direction) : source[from];
    } else {
      if (!(field.wire in source)) continue;
      out[sdkKey] = field.type ? remapWire(source[field.wire], field.type, direction) : source[field.wire];
    }
  }
  return out;
}

/** Renames a request payload's keys from idiomatic SDK names to wire names. */
export function toWire(value: unknown, typeName: string): unknown {
  return remapWire(value, typeName, "toWire");
}

/** Renames a response payload's keys from wire names to idiomatic SDK names. */
export function fromWire(value: unknown, typeName: string): unknown {
  return remapWire(value, typeName, "fromWire");
}

/**
 * A single in-flight HTTP attempt as seen by middleware. Middleware may mutate
 * `headers`, replace `body`, or short-circuit by returning a response without
 * calling `next`. `attempt` increments on each retry; `meta` is a free-form
 * scratch space middleware can use to coordinate across the chain.
 */
export interface SdkRequest {
  method: string;
  url: string;
  headers: Record<string, string>;
  body: BodyInit | undefined;
  operationId: string;
  attempt: number;
  signal: AbortSignal;
  meta: Record<string, unknown>;
}

export type SdkNext = (request: SdkRequest) => Promise<SdkResponse<unknown>>;

/**
 * User-supplied request interceptor. Runs once per HTTP attempt (so retries
 * pass through it N times). Compose patterns like logging, tracing, caching,
 * custom auth, or response transforms without forking the generator.
 *
 * @example
 *   configureClient({
 *     middleware: [
 *       async (req, next) => {
 *         const res = await next(req);
 *         console.log(`${req.method} ${req.url} → ${res.statusCode}`);
 *         return res;
 *       },
 *     ],
 *   });
 */
export type Middleware = (request: SdkRequest, next: SdkNext) => Promise<SdkResponse<unknown>>;

export interface RetryConfig {
  maxAttempts: number;
  retryOn: readonly number[];
  backoffMs: number;
  maxBackoffMs: number;
}

export interface IdempotencyConfig {
  /** Defaults to `true`. Set to `false` to disable client-side key generation. */
  enabled?: boolean;
  /** Header name. Defaults to `Idempotency-Key` (Stripe convention). */
  headerName?: string;
  /** HTTP methods that should receive a key. Defaults to `["POST", "PATCH"]`. */
  methods?: readonly string[];
}

export interface ClientAuth {
  /** Bearer token selected in SDK Studio. */
  bearer?: string;

  bearerAuth?: string;

  /** Extra headers attached to every request (escape hatch). */
  headers?: Record<string, string>;
}

/** A breadcrumb: one event in the trail leading up to an error. */
export interface Breadcrumb {
  timestamp?: string;
  type?: string;
  category?: string;
  level?: "debug" | "info" | "warning" | "error";
  message?: string;
  data?: Record<string, unknown>;
}

export interface LoggingConfig {
  enabled?: boolean;
  endpoint?: string;
  apiKey?: string;
  /**
   * GDPR consent gate. When false (the default), personal data — the user,
   * device/page context, and breadcrumbs — is NOT sent; only the error itself
   * and the operation are reported. Call `setLoggingConsent(true)` once the end
   * user has approved tracking.
   */
  consent?: boolean;
  /** Deployment environment forwarded with every logged event (e.g. "production"). */
  environment?: string;
  /** Release/version identifier forwarded with every logged event. */
  release?: string;
  /** User metadata attached to logged events (e.g. `{ id, email }`). Consent-gated. */
  user?: Record<string, unknown>;
  /** Arbitrary tags attached to logged events (e.g. `{ region: "eu" }`). */
  tags?: Record<string, unknown>;
  /** Max breadcrumbs retained in the rolling buffer (default 30). */
  maxBreadcrumbs?: number;
}

export interface ClientConfig {
  baseUrl?: string;
  auth?: ClientAuth;
  retry?: Partial<RetryConfig>;
  idempotency?: IdempotencyConfig;
  timeoutMs?: number;
  logging?: LoggingConfig;
  onResponse?: (response: SdkResponse<unknown>) => void;
  /**
   * User middleware chain. Each middleware wraps a single HTTP attempt — they
   * see every retry. Outermost-first ordering: `[a, b]` runs `a` → `b` → core
   * transport, then unwinds.
   */
  middleware?: readonly Middleware[];
}

export interface SdkRequestOptions {
  method: string;
  path: string;
  query?: Record<string, unknown>;
  body?: unknown;
  /** Per-request headers (merged over auth headers) — used by request hooks. */
  headers?: Record<string, string>;
  contentType?: string;
  operationId: string;
  config?: ClientConfig;
  /**
   * Per-request override. Pass a string to use a specific key, `null` to
   * suppress the auto-generated key for this call. `undefined` (the default)
   * uses the config's idempotency policy.
   */
  idempotencyKey?: string | null;
  /**
   * Per-call retry override. The generator emits this for operations the SDK
   * owner gave method-specific reliability settings; it layers over the config's
   * retry policy (and the client defaults) for this call only.
   */
  retry?: Partial<RetryConfig>;
  /** Per-call timeout override (ms), layered over config / client default. */
  timeoutMs?: number;
}

/**
 * The request context passed to an operation's `beforeRequest` hook. Read
 * `params`, or mutate `query` / `body` / `headers`, then return it — the returned
 * context is what the SDK sends. (SDK Studio "custom code".)
 *
 * Generic over the body + query shapes so a hook can refine them (the return type
 * is editable via the type parameters) while the base shape stays strict. The
 * defaults are open records, so a NEW `query`/`body` field the hook adds still
 * type-checks and is passed straight through to the request.
 */
export interface RequestContext<
  TBody = Record<string, unknown>,
  TQuery = Record<string, unknown>,
> {
  params: Record<string, unknown>;
  query: TQuery;
  body: TBody;
  headers: Record<string, string>;
}

const DEFAULT_RETRY: RetryConfig = {
  maxAttempts: 3,
  retryOn: [408, 425, 429, 500, 502, 503, 504],
  backoffMs: 500,
  maxBackoffMs: 8000,
};

const DEFAULT_IDEMPOTENCY: Required<IdempotencyConfig> = {
  enabled: true,
  headerName: "Idempotency-Key",
  methods: ["POST", "PATCH"],
};

// Baked monitoring telemetry. `enabled` is false at rest — the endpoint is
// pre-wired, but nothing is sent until the consumer opts in (see setLoggingConfig).
const DEFAULT_LOGGING: LoggingConfig = {"enabled":false};

const DEFAULT_TIMEOUT_MS = 30000;
const IDEMPOTENT_METHODS = new Set(["GET", "HEAD", "PUT", "DELETE", "OPTIONS"]);
// POSTs/PATCHes are not safe to blindly retry on 5xx; only the explicit
// "back off and try again" statuses are safe across all methods.
const ALWAYS_RETRYABLE_STATUSES = new Set([429, 503]);
const REQUEST_ID_HEADERS = ["x-request-id", "openai-request-id", "x-amzn-requestid"];

let clientConfig: ClientConfig = { baseUrl: "https://sandbox-api.paddle.com" };

export function configureClient(config?: ClientConfig): ClientConfig {
  clientConfig = mergeConfig(clientConfig, config ?? {});
  return clientConfig;
}

export function getClientConfig(): ClientConfig {
  return clientConfig;
}

// ── Breadcrumbs + consent-gated context ────────────────────────────────────────
// The SDK keeps a rolling buffer of breadcrumbs (its own HTTP calls, plus
// anything the app records via addBreadcrumb) and, when the end user has granted
// consent, attaches the user + device/page context to each reported error.

const DEFAULT_MAX_BREADCRUMBS = 30;
let breadcrumbs: Breadcrumb[] = [];

/** Records a breadcrumb (navigation, click, log line, …) into the rolling buffer. */
export function addBreadcrumb(crumb: Breadcrumb): void {
  const max = clientConfig.logging?.maxBreadcrumbs ?? DEFAULT_MAX_BREADCRUMBS;
  breadcrumbs.push({ timestamp: new Date().toISOString(), ...crumb });
  if (breadcrumbs.length > max) breadcrumbs = breadcrumbs.slice(-max);
}

/** Clears the breadcrumb buffer (e.g. on logout or route change). */
export function clearBreadcrumbs(): void {
  breadcrumbs = [];
}

/** Sets the user attached to reported errors (only sent once consent is granted). */
export function setUser(user: Record<string, unknown> | undefined): void {
  clientConfig = mergeConfig(clientConfig, { logging: { user } });
}

/** Grants/revokes GDPR consent for sending the user + device/page context + breadcrumbs. */
export function setLoggingConsent(consent: boolean): void {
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
export function setLoggingConfig(config: LoggingConfig): void {
  // Opting in IS the point of this call, so `enabled` defaults to true here —
  // but an explicit `enabled: false` still wins, making this the off switch too.
  clientConfig = mergeConfig(clientConfig, {
    logging: { enabled: true, ...config },
  });
}

/** The logging config currently in effect (baked defaults + any overrides). */
export function getLoggingConfig(): LoggingConfig {
  return { ...DEFAULT_LOGGING, ...(clientConfig.logging ?? {}) };
}

// Captures device/page context — browser-safe (guarded for non-DOM runtimes).
// `globalThis` is cast through `unknown` so this compiles whether or not the
// consumer's tsconfig includes the DOM lib.
function captureContext(): Record<string, unknown> {
  const g = globalThis as unknown as {
    navigator?: { userAgent?: string; language?: string; onLine?: boolean };
    screen?: { width?: number; height?: number };
    location?: { href?: string };
    document?: { title?: string; referrer?: string };
  };
  const ctx: Record<string, unknown> = {};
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

export async function sdkRequest<T>(options: SdkRequestOptions): Promise<SdkResponse<T>> {
  const config = options.config ?? clientConfig;
  // Retry/timeout layering: client defaults → config policy → per-call override
  // (the generator emits `options.retry` / `options.timeoutMs` for operations
  // with method-specific reliability settings).
  const retry: RetryConfig = { ...DEFAULT_RETRY, ...(config.retry ?? {}), ...(options.retry ?? {}) };
  const idempotency: Required<IdempotencyConfig> = { ...DEFAULT_IDEMPOTENCY, ...(config.idempotency ?? {}) };
  const timeoutMs = options.timeoutMs ?? config.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const method = options.method.toUpperCase();
  const contentType = options.contentType ?? "application/json";
  const userMiddleware = config.middleware ?? [];
  const dispatch = composeMiddleware(userMiddleware, coreTransport);

  // Idempotency key is generated once and reused across retries so the server
  // can deduplicate. Per-call overrides: `string` sets a specific key, `null`
  // suppresses, `undefined` falls back to config policy.
  let idempotencyKey: string | null | undefined = options.idempotencyKey;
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
    const headers: Record<string, string> = { ...(config.auth?.headers ?? {}), ...(options.headers ?? {}) };
    const extraQuery: Record<string, string> = {};
    await applyAuth(config, headers, extraQuery);
    // For multipart, the runtime sets Content-Type (with the boundary) itself.
    if (options.body !== undefined && !contentType.startsWith("multipart/form-data")) {
      headers["Content-Type"] = contentType;
    }
    if (idempotencyKey) headers[idempotency.headerName] = idempotencyKey;
    headers["traceparent"] = `00-${trace.traceId}-${trace.spanId}-01`;

    const url = buildUrl(config.baseUrl ?? "", options.path, options.query, extraQuery);
    const body = serializeBody(options.body, contentType);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    const request: SdkRequest = {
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
        const typed = result as SdkResponse<T>;
        addBreadcrumb({ type: "http", category: "http", level: "info", data: { method: options.method, url: options.path, status_code: result.statusCode } });
        logSpan(options, config, trace, spanStart, "ok");
        config.onResponse?.(typed);
        return typed;
      }

      if (attempt < retry.maxAttempts && shouldRetryStatus(method, result.statusCode, retry.retryOn)) {
        await sleep(computeBackoff(retry, attempt, result.headers["retry-after"] ?? null));
        continue;
      }

      const httpError = new SdkHttpError(result.statusCode, "", result.data, result.headers, result.requestId);
      logSpan(options, config, trace, spanStart, "error");
      await logError(httpError, options, config, trace);
      addBreadcrumb({ type: "http", category: "http", level: "error", data: { method: options.method, url: options.path, status_code: result.statusCode } });
      throw httpError;
    } catch (error) {
      clearTimeout(timer);
      if (error instanceof SdkHttpError) throw error;

      const wrapped =
        error instanceof Error && error.name === "AbortError"
          ? new SdkTimeoutError(timeoutMs)
          : error instanceof SdkNetworkError || error instanceof SdkTimeoutError
            ? error
            : new SdkNetworkError(error);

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
  throw new SdkNetworkError(new Error(`Request '${options.operationId}' produced no attempts`));
}

/**
 * Composes a middleware chain into a single dispatch function. The first
 * middleware in `stack` is the outermost; `terminal` is the innermost call
 * (the actual HTTP transport).
 */
function composeMiddleware(stack: readonly Middleware[], terminal: SdkNext): SdkNext {
  if (stack.length === 0) return terminal;
  return stack.reduceRight<SdkNext>((next, mw) => (req) => mw(req, next), terminal);
}

/**
 * Innermost dispatch: performs the actual `fetch` and assembles an
 * `SdkResponse`. Non-2xx responses are returned as-is so middleware can
 * inspect or transform them; only network/abort errors throw.
 */
async function coreTransport(request: SdkRequest): Promise<SdkResponse<unknown>> {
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

function generateIdempotencyKey(): string {
  // crypto.randomUUID is available in Node 19+, modern browsers, Deno, Bun,
  // and Cloudflare Workers. Fall back to a Math.random UUID v4 for older
  // runtimes — sufficient for client-side idempotency keys (server uniqueness
  // is the actual guarantee).
  const g = globalThis as { crypto?: { randomUUID?: () => string } };
  if (g.crypto?.randomUUID) return g.crypto.randomUUID();
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function randomHex(bytes: number): string {
  const g = globalThis as { crypto?: { getRandomValues?: (a: Uint8Array) => Uint8Array } };
  const arr = new Uint8Array(bytes);
  if (g.crypto?.getRandomValues) {
    g.crypto.getRandomValues(arr);
  } else {
    for (let i = 0; i < bytes; i += 1) arr[i] = (Math.random() * 256) | 0;
  }
  return Array.from(arr, (b) => b.toString(16).padStart(2, "0")).join("");
}

// W3C trace-context ids: a 16-byte trace id + an 8-byte span id (lowercase hex).
// The trace id correlates this request's client error with the server error the
// backend's Octri package reports for the same request.
function generateTraceId(): string {
  return randomHex(16);
}
function generateSpanId(): string {
  return randomHex(8);
}

function mergeConfig(base: ClientConfig, overrides: ClientConfig): ClientConfig {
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

function buildUrl(
  baseUrl: string,
  path: string,
  query: Record<string, unknown> | undefined,
  extraQuery: Record<string, string>,
): string {
  const params = new URLSearchParams();
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value === undefined || value === null) continue;
      if (Array.isArray(value)) {
        for (const item of value) {
          if (item === undefined || item === null) continue;
          params.append(key, formatQueryValue(item));
        }
      } else if (typeof value === "object") {
        params.append(key, JSON.stringify(value));
      } else {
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
  if (!qs) return root;
  return root.includes("?") ? `${root}&${qs}` : `${root}?${qs}`;
}

function formatQueryValue(value: unknown): string {
  if (value instanceof Date) return value.toISOString();
  return String(value);
}

/**
 * Reads the configured auth and applies each declared scheme. Auth fields the
 * caller didn't populate are silently skipped — callers only need to set the
 * schemes they actually use.
 */
async function applyAuth(
  config: ClientConfig,
  headers: Record<string, string>,
  query: Record<string, string>,
): Promise<void> {
  const auth = config.auth;
  if (!auth) return;

  if (auth.bearer) headers["Authorization"] = "Bearer " + auth.bearer;

  if (auth.bearerAuth) headers["Authorization"] = "Bearer " + auth.bearerAuth;
}

function serializeBody(body: unknown, contentType: string): BodyInit | undefined {
  if (body === undefined) return undefined;
  if (contentType === "application/json") return JSON.stringify(body);
  // multipart/form-data: build a FormData from the field map. Blob/File values
  // become file parts; everything else is appended as a string. The runtime
  // sets the Content-Type (with boundary), so the header isn't set manually.
  if (contentType.startsWith("multipart/form-data") && body !== null && typeof body === "object" && !(body instanceof FormData)) {
    const form = new FormData();
    for (const [key, value] of Object.entries(body as Record<string, unknown>)) {
      if (value === undefined || value === null) continue;
      form.append(key, value instanceof Blob ? value : String(value));
    }
    return form;
  }
  return body as BodyInit;
}

function collectHeaders(response: Response): Record<string, string> {
  const out: Record<string, string> = {};
  response.headers.forEach((value, key) => { out[key.toLowerCase()] = value; });
  return out;
}

function findRequestId(headers: Record<string, string>): string | null {
  for (const name of REQUEST_ID_HEADERS) {
    if (headers[name]) return headers[name];
  }
  return null;
}

async function parseResponseBody(response: Response): Promise<unknown> {
  const contentType = response.headers.get("Content-Type") ?? "";
  if (contentType.includes("application/json")) {
    const text = await response.text();
    return text ? JSON.parse(text) : null;
  }
  if (contentType.startsWith("text/")) return response.text();
  if (response.status === 204 || response.status === 205) return null;
  return response.blob();
}

function shouldRetryStatus(method: string, status: number, retryOn: readonly number[]): boolean {
  if (!retryOn.includes(status)) return false;
  if (IDEMPOTENT_METHODS.has(method)) return true;
  return ALWAYS_RETRYABLE_STATUSES.has(status);
}

function computeBackoff(retry: RetryConfig, attempt: number, retryAfter: string | null): number {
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

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * One Server-Sent Event yielded by `sdkStream`. The `data` field is parsed as
 * JSON when the value looks like JSON (`{...}` or `[...]`) and as the raw
 * string otherwise. Sentinel values like `[DONE]` arrive as strings so
 * consumers can terminate the stream explicitly.
 */
export interface SdkStreamEvent<T> {
  event: string;
  data: T;
  id: string | null;
  retry: number | null;
}

export interface SdkStreamOptions {
  method: string;
  path: string;
  query?: Record<string, unknown>;
  body?: unknown;
  contentType?: string;
  operationId: string;
  config?: ClientConfig;
  /** Aborts the underlying fetch and closes the stream. */
  signal?: AbortSignal;
}

/**
 * Opens an SSE stream and yields parsed events. Bypasses the retry loop and
 * idempotency layer — streaming connections are long-lived and reconnect is
 * the consumer's responsibility. Auth is applied normally; user middleware
 * is not invoked because the response body is consumed incrementally.
 */
export async function* sdkStream<T = unknown>(
  options: SdkStreamOptions,
): AsyncGenerator<SdkStreamEvent<T>> {
  const config = options.config ?? clientConfig;
  const method = options.method.toUpperCase();
  const headers: Record<string, string> = { ...(config.auth?.headers ?? {}) };
  const extraQuery: Record<string, string> = {};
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
    throw new SdkHttpError(response.status, response.statusText, errBody, respHeaders, requestId);
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let eventName: string | null = null;
  let eventId: string | null = null;
  let eventRetry: number | null = null;
  let dataLines: string[] = [];

  const flush = (): SdkStreamEvent<T> | null => {
    if (dataLines.length === 0) {
      eventName = null;
      return null;
    }
    const raw = dataLines.join("\n");
    let parsed: unknown = raw;
    const trimmed = raw.trim();
    if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
      try { parsed = JSON.parse(raw); } catch { parsed = raw; }
    }
    const ev: SdkStreamEvent<T> = {
      event: eventName ?? "message",
      data: parsed as T,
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
        if (final) yield final;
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
          if (ev) yield ev;
        } else {
          processSseLine(line, dataLines, (name) => { eventName = name; }, (id) => { eventId = id; }, (r) => { eventRetry = r; });
        }
      }
    }
  } finally {
    try { reader.releaseLock(); } catch { /* already released */ }
  }
}

function processSseLine(
  line: string,
  dataLines: string[],
  setEvent: (name: string) => void,
  setId: (id: string) => void,
  setRetry: (retry: number) => void,
): void {
  if (line.startsWith(":")) return; // comment
  const colon = line.indexOf(":");
  const field = colon === -1 ? line : line.slice(0, colon);
  let value = colon === -1 ? "" : line.slice(colon + 1);
  if (value.startsWith(" ")) value = value.slice(1);
  switch (field) {
    case "event": setEvent(value); return;
    case "data": dataLines.push(value); return;
    case "id": setId(value); return;
    case "retry": {
      const n = Number.parseInt(value, 10);
      if (!Number.isNaN(n)) setRetry(n);
      return;
    }
  }
}

/**
 * Configuration for `waitFor` — the LRO polling helper. The poller starts at
 * `intervalMs` and doubles (with jitter) until `maxIntervalMs`, abandoning if
 * `timeoutMs` elapses before terminal state is reached.
 */
export interface WaitForConfig {
  intervalMs?: number;
  maxIntervalMs?: number;
  timeoutMs?: number;
  signal?: AbortSignal;
}

const DEFAULT_WAIT_FOR: Required<Omit<WaitForConfig, "signal">> = {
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
export async function waitFor<T>(
  poll: () => Promise<T>,
  isTerminal: (result: T) => { done: boolean; failed?: boolean; reason?: string },
  config?: WaitForConfig,
): Promise<T> {
  const cfg = { ...DEFAULT_WAIT_FOR, ...(config ?? {}) };
  const deadline = Date.now() + cfg.timeoutMs;
  let interval = cfg.intervalMs;
  while (true) {
    if (config?.signal?.aborted) {
      throw new SdkNetworkError(new Error("waitFor aborted"));
    }
    const result = await poll();
    const state = isTerminal(result);
    if (state.done) {
      if (state.failed) {
        throw new SdkNetworkError(new Error(`Operation failed: ${state.reason ?? "unknown"}`));
      }
      return result;
    }
    if (Date.now() >= deadline) {
      throw new SdkTimeoutError(cfg.timeoutMs);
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
function logSpan(
  options: SdkRequestOptions,
  config: ClientConfig,
  trace: { traceId: string; spanId: string },
  startTime: string,
  status: "ok" | "error",
): void {
  const logging: LoggingConfig = { ...DEFAULT_LOGGING, ...(config.logging ?? {}) };
  if (!logging.enabled || !logging.endpoint) return;
  const tracesUrl = logging.endpoint.replace(/\/ingest\/?$/, "/traces");
  const span: Record<string, unknown> = {
    traceId: trace.traceId,
    spanId: trace.spanId,
    name: `${options.method.toUpperCase()} ${options.path}`,
    service: "client",
    operationId: options.operationId,
    startTime,
    endTime: new Date().toISOString(),
    status,
  };
  if (logging.environment) span.environment = logging.environment;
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

async function logError(
  error: SdkHttpError | SdkNetworkError | SdkTimeoutError,
  options: SdkRequestOptions,
  config: ClientConfig,
  trace?: { traceId: string; spanId: string },
): Promise<void> {
  const logging: LoggingConfig = { ...DEFAULT_LOGGING, ...(config.logging ?? {}) };
  if (!logging.enabled || !logging.endpoint) return;
  // eventId lets the monitoring backend deduplicate retried deliveries; the rest
  // are enrichment fields it understands (level, stack, user/tags, etc.).
  const payload: Record<string, unknown> = {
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
  if (error instanceof SdkHttpError) {
    payload.statusCode = error.statusCode;
  }
  if (error.requestId) payload.requestId = error.requestId;
  if (logging.environment) payload.environment = logging.environment;
  if (logging.release) payload.release = logging.release;
  if (logging.tags) payload.tags = logging.tags;
  // Personal data — the user, device/page context, and breadcrumbs — is only
  // sent once the end user has granted consent (GDPR-safe by default).
  if (logging.consent === true) {
    if (logging.user) payload.user = logging.user;
    const ctx = captureContext();
    if (Object.keys(ctx).length > 0) payload.context = ctx;
    if (breadcrumbs.length > 0) payload.breadcrumbs = breadcrumbs.slice();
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
  } catch {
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
export class Paginator<T> {
  hasMore: boolean = true;
  currentCursor?: string;
  currentOffset?: number;
  total?: number;
  currentPage?: number;
  totalPages?: number;
  nextUrl?: string;
  previousUrl?: string;

  private readonly _fetchNext: (state: Paginator<T>) => Promise<T[]>;
  private readonly _fetchPrev: ((state: Paginator<T>) => Promise<T[] | null>) | null;

  constructor(opts: {
    fetchNext: (state: Paginator<T>) => Promise<T[]>;
    fetchPrev?: (state: Paginator<T>) => Promise<T[] | null>;
    initialState?: Partial<Paginator<T>>;
  }) {
    if (opts.initialState) Object.assign(this, opts.initialState);
    this._fetchNext = opts.fetchNext;
    this._fetchPrev = opts.fetchPrev ?? null;
  }

  async nextPage(): Promise<T[]> {
    if (!this.hasMore) return [];
    return await this._fetchNext(this);
  }

  async previousPage(): Promise<T[] | null> {
    if (!this._fetchPrev) return null;
    return await this._fetchPrev(this);
  }

  async *[Symbol.asyncIterator](): AsyncIterator<T> {
    while (this.hasMore) {
      const items = await this.nextPage();
      if (items.length === 0) break;
      for (const item of items) yield item;
    }
  }

  async toArray(): Promise<T[]> {
    const all: T[] = [];
    for await (const item of this) all.push(item);
    return all;
  }
}

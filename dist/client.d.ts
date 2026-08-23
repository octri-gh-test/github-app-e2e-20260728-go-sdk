export interface SdkResponse<T> {
    data: T;
    statusCode: number;
    headers: Readonly<Record<string, string>>;
    requestId: string | null;
    latencyMs: number;
    attempt: number;
}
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
/** Renames a request payload's keys from idiomatic SDK names to wire names. */
export declare function toWire(value: unknown, typeName: string): unknown;
/** Renames a response payload's keys from wire names to idiomatic SDK names. */
export declare function fromWire(value: unknown, typeName: string): unknown;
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
export interface RequestContext<TBody = Record<string, unknown>, TQuery = Record<string, unknown>> {
    params: Record<string, unknown>;
    query: TQuery;
    body: TBody;
    headers: Record<string, string>;
}
export declare function configureClient(config?: ClientConfig): ClientConfig;
export declare function getClientConfig(): ClientConfig;
/** Records a breadcrumb (navigation, click, log line, …) into the rolling buffer. */
export declare function addBreadcrumb(crumb: Breadcrumb): void;
/** Clears the breadcrumb buffer (e.g. on logout or route change). */
export declare function clearBreadcrumbs(): void;
/** Sets the user attached to reported errors (only sent once consent is granted). */
export declare function setUser(user: Record<string, unknown> | undefined): void;
/** Grants/revokes GDPR consent for sending the user + device/page context + breadcrumbs. */
export declare function setLoggingConsent(consent: boolean): void;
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
export declare function setLoggingConfig(config: LoggingConfig): void;
/** The logging config currently in effect (baked defaults + any overrides). */
export declare function getLoggingConfig(): LoggingConfig;
export declare function sdkRequest<T>(options: SdkRequestOptions): Promise<SdkResponse<T>>;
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
export declare function sdkStream<T = unknown>(options: SdkStreamOptions): AsyncGenerator<SdkStreamEvent<T>>;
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
/**
 * Polls a long-running operation until it reaches a terminal state. The
 * generator emits the underlying poll function and a terminality predicate;
 * `waitFor` handles the backoff loop, cancellation, and timeout.
 *
 * Throws `SdkTimeoutError` on deadline; rethrows whatever `poll` throws.
 */
export declare function waitFor<T>(poll: () => Promise<T>, isTerminal: (result: T) => {
    done: boolean;
    failed?: boolean;
    reason?: string;
}, config?: WaitForConfig): Promise<T>;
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
export declare class Paginator<T> {
    hasMore: boolean;
    currentCursor?: string;
    currentOffset?: number;
    total?: number;
    currentPage?: number;
    totalPages?: number;
    nextUrl?: string;
    previousUrl?: string;
    private readonly _fetchNext;
    private readonly _fetchPrev;
    constructor(opts: {
        fetchNext: (state: Paginator<T>) => Promise<T[]>;
        fetchPrev?: (state: Paginator<T>) => Promise<T[] | null>;
        initialState?: Partial<Paginator<T>>;
    });
    nextPage(): Promise<T[]>;
    previousPage(): Promise<T[] | null>;
    [Symbol.asyncIterator](): AsyncIterator<T>;
    toArray(): Promise<T[]>;
}

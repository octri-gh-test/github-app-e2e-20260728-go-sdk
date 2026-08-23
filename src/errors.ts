export type ValidationCode =
  | "enum"
  | "range"
  | "length"
  | "items"
  | "pattern"
  | "required"
  | "format:email"
  | "format:uri"
  | "format:uuid"
  | "format:date"
  | "format:date-time";

export interface ValidationMeta {
  allowed?: readonly unknown[];
  min?: number;
  max?: number;
  pattern?: string;
  exclusive?: { min?: boolean; max?: boolean };
}

export class SdkError extends Error {
  override name = "SdkError";

  constructor(message: string) {
    super(message);
  }
}

export class SdkValidationError extends SdkError {
  override name = "SdkValidationError";

  constructor(
    public readonly field: string,
    public readonly code: ValidationCode,
    message: string,
    public readonly meta: ValidationMeta = {},
  ) {
    super(message);
  }
}

export class SdkHttpError extends SdkError {
  override name = "SdkHttpError";

  constructor(
    public readonly statusCode: number,
    public readonly statusText: string,
    public readonly body: unknown,
    public readonly headers: Readonly<Record<string, string>>,
    public readonly requestId: string | null,
  ) {
    super(`HTTP ${statusCode} ${statusText}`);
  }
}

export class SdkNetworkError extends SdkError {
  override name = "SdkNetworkError";

  public readonly cause: unknown;

  constructor(
    cause: unknown,
    public readonly requestId: string | null = null,
  ) {
    super(cause instanceof Error ? cause.message : String(cause));
    this.cause = cause;
  }
}

export class SdkTimeoutError extends SdkError {
  override name = "SdkTimeoutError";

  constructor(
    public readonly elapsedMs: number,
    public readonly requestId: string | null = null,
  ) {
    super(`Request timed out after ${elapsedMs}ms`);
  }
}

/**
 * A configured credential cannot be used as the scheme requires. The `code` is
 * the capability's canonical diagnostic identifier, so a caller can branch on
 * the specific defect rather than parsing the message.
 */
export class SdkCredentialError extends SdkError {
  override name = "SdkCredentialError";

  constructor(
    public readonly code: string,
    public readonly field: string,
    message: string,
  ) {
    super(message);
  }
}

/**
 * The operation requires authentication this package cannot supply: every
 * security alternative the specification offers names a scheme this build
 * exposes no credential for. The call is refused before it is dispatched rather
 * than sent unauthenticated for the server to reject.
 */
export class SdkAuthError extends SdkError {
  override name = "SdkAuthError";

  constructor(
    public readonly operationId: string,
    public readonly requiredSchemes: readonly string[],
  ) {
    super(
      `Operation ${operationId} requires authentication (${requiredSchemes.join(" or ")}), which this SDK cannot supply`,
    );
  }
}

/**
 * The caller aborted the request through the `signal` it passed in. Distinct
 * from `SdkTimeoutError`, which the SDK raises on its own deadline: a
 * cancellation is the caller's decision, so it is never retried and carries the
 * caller's abort reason.
 */
export class SdkCancelledError extends SdkError {
  override name = "SdkCancelledError";

  public readonly cause: unknown;

  constructor(
    cause: unknown = undefined,
    public readonly requestId: string | null = null,
  ) {
    super("Request cancelled by the caller");
    this.cause = cause;
  }
}

/**
 * A long-running operation reached a state its descriptor lists as a failure.
 *
 * Distinct from `SdkNetworkError`, which is what this used to be: nothing went wrong
 * with the request. The service answered, and its answer was that the operation will
 * not complete. A caller retrying a dropped connection and a caller reporting a failed
 * job are doing different things, so they need different types. The terminal state is
 * carried verbatim, because it is the only thing that says *why*.
 */
export class SdkOperationFailedError extends SdkError {
  override name = "SdkOperationFailedError";

  constructor(public readonly state: string | undefined) {
    super(`Operation failed in state ${state ?? "unknown"}`);
  }
}

/**
 * A streamed record could not be decoded into its declared event type.
 *
 * The alternative was handing back the raw text, which is worse than an error:
 * the operation's signature promises a parsed event, so a silent fallback makes
 * the type a lie and moves the failure somewhere the caller cannot attribute it.
 * The offending payload is carried verbatim so a caller can log or inspect what
 * the service actually sent.
 */
export class SdkStreamParseError extends SdkError {
  override name = "SdkStreamParseError";

  public readonly cause: unknown;

  constructor(
    public readonly payload: string,
    cause: unknown = undefined,
    public readonly requestId: string | null = null,
    public readonly reason:
      | "invalid-json"
      | "missing-event-field"
      | "non-record-event-field"
      | "invalid-utf8" = "invalid-json",
    public readonly eventField: readonly string[] | null = null,
  ) {
    super(
      reason === "invalid-json"
        ? "Malformed streamed event: the payload is not valid JSON"
        : reason === "missing-event-field"
          ? `Malformed streamed event: event field '${eventField?.join(".") ?? ""}' is absent`
          : reason === "non-record-event-field"
            ? `Malformed streamed event: event field '${eventField?.join(".") ?? ""}' crosses a non-record value`
            : "Malformed streamed event: the payload is not valid UTF-8",
    );
    this.cause = cause;
  }
}

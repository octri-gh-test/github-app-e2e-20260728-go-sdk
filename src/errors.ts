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

  constructor(cause: unknown, public readonly requestId: string | null = null) {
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

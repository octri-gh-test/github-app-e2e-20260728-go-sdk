export type ValidationCode = "enum" | "range" | "length" | "items" | "pattern" | "required" | "format:email" | "format:uri" | "format:uuid" | "format:date" | "format:date-time";
export interface ValidationMeta {
    allowed?: readonly unknown[];
    min?: number;
    max?: number;
    pattern?: string;
    exclusive?: {
        min?: boolean;
        max?: boolean;
    };
}
export declare class SdkError extends Error {
    name: string;
    constructor(message: string);
}
export declare class SdkValidationError extends SdkError {
    readonly field: string;
    readonly code: ValidationCode;
    readonly meta: ValidationMeta;
    name: string;
    constructor(field: string, code: ValidationCode, message: string, meta?: ValidationMeta);
}
export declare class SdkHttpError extends SdkError {
    readonly statusCode: number;
    readonly statusText: string;
    readonly body: unknown;
    readonly headers: Readonly<Record<string, string>>;
    readonly requestId: string | null;
    name: string;
    constructor(statusCode: number, statusText: string, body: unknown, headers: Readonly<Record<string, string>>, requestId: string | null);
}
export declare class SdkNetworkError extends SdkError {
    readonly requestId: string | null;
    name: string;
    readonly cause: unknown;
    constructor(cause: unknown, requestId?: string | null);
}
export declare class SdkTimeoutError extends SdkError {
    readonly elapsedMs: number;
    readonly requestId: string | null;
    name: string;
    constructor(elapsedMs: number, requestId?: string | null);
}

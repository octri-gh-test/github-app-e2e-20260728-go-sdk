"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SdkTimeoutError = exports.SdkNetworkError = exports.SdkHttpError = exports.SdkValidationError = exports.SdkError = void 0;
class SdkError extends Error {
    name = "SdkError";
    constructor(message) {
        super(message);
    }
}
exports.SdkError = SdkError;
class SdkValidationError extends SdkError {
    field;
    code;
    meta;
    name = "SdkValidationError";
    constructor(field, code, message, meta = {}) {
        super(message);
        this.field = field;
        this.code = code;
        this.meta = meta;
    }
}
exports.SdkValidationError = SdkValidationError;
class SdkHttpError extends SdkError {
    statusCode;
    statusText;
    body;
    headers;
    requestId;
    name = "SdkHttpError";
    constructor(statusCode, statusText, body, headers, requestId) {
        super(`HTTP ${statusCode} ${statusText}`);
        this.statusCode = statusCode;
        this.statusText = statusText;
        this.body = body;
        this.headers = headers;
        this.requestId = requestId;
    }
}
exports.SdkHttpError = SdkHttpError;
class SdkNetworkError extends SdkError {
    requestId;
    name = "SdkNetworkError";
    cause;
    constructor(cause, requestId = null) {
        super(cause instanceof Error ? cause.message : String(cause));
        this.requestId = requestId;
        this.cause = cause;
    }
}
exports.SdkNetworkError = SdkNetworkError;
class SdkTimeoutError extends SdkError {
    elapsedMs;
    requestId;
    name = "SdkTimeoutError";
    constructor(elapsedMs, requestId = null) {
        super(`Request timed out after ${elapsedMs}ms`);
        this.elapsedMs = elapsedMs;
        this.requestId = requestId;
    }
}
exports.SdkTimeoutError = SdkTimeoutError;

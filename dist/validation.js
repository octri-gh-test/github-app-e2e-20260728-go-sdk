"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateEnum = validateEnum;
exports.validateRange = validateRange;
exports.validateLength = validateLength;
exports.validateItems = validateItems;
exports.validatePattern = validatePattern;
exports.validateDate = validateDate;
const errors_1 = require("./errors");
function validateEnum(field, value, allowed) {
    if (!allowed.includes(value)) {
        throw new errors_1.SdkValidationError(field, "enum", `Validation failed for '${field}': must be one of ${allowed.join(", ")}`, { allowed });
    }
}
function validateRange(field, value, opts) {
    if (opts.min !== undefined && value < opts.min) {
        throw new errors_1.SdkValidationError(field, "range", `Validation failed for '${field}': must be >= ${opts.min}`, { min: opts.min });
    }
    if (opts.max !== undefined && value > opts.max) {
        throw new errors_1.SdkValidationError(field, "range", `Validation failed for '${field}': must be <= ${opts.max}`, { max: opts.max });
    }
    if (opts.exclusiveMin !== undefined && value <= opts.exclusiveMin) {
        throw new errors_1.SdkValidationError(field, "range", `Validation failed for '${field}': must be > ${opts.exclusiveMin}`, { min: opts.exclusiveMin, exclusive: { min: true } });
    }
    if (opts.exclusiveMax !== undefined && value >= opts.exclusiveMax) {
        throw new errors_1.SdkValidationError(field, "range", `Validation failed for '${field}': must be < ${opts.exclusiveMax}`, { max: opts.exclusiveMax, exclusive: { max: true } });
    }
    if (opts.multipleOf !== undefined && opts.multipleOf !== 0 && value % opts.multipleOf !== 0) {
        throw new errors_1.SdkValidationError(field, "range", `Validation failed for '${field}': must be a multiple of ${opts.multipleOf}`);
    }
}
function validateLength(field, value, opts) {
    if (opts.min !== undefined && value.length < opts.min) {
        throw new errors_1.SdkValidationError(field, "length", `Validation failed for '${field}': length must be >= ${opts.min}`, { min: opts.min });
    }
    if (opts.max !== undefined && value.length > opts.max) {
        throw new errors_1.SdkValidationError(field, "length", `Validation failed for '${field}': length must be <= ${opts.max}`, { max: opts.max });
    }
}
function validateItems(field, value, opts) {
    if (opts.min !== undefined && value.length < opts.min) {
        throw new errors_1.SdkValidationError(field, "items", `Validation failed for '${field}': must have at least ${opts.min} items`, { min: opts.min });
    }
    if (opts.max !== undefined && value.length > opts.max) {
        throw new errors_1.SdkValidationError(field, "items", `Validation failed for '${field}': must have at most ${opts.max} items`, { max: opts.max });
    }
}
function validatePattern(field, value, pattern) {
    if (!new RegExp(pattern).test(value)) {
        throw new errors_1.SdkValidationError(field, "pattern", `Validation failed for '${field}': must match pattern ${pattern}`, { pattern });
    }
}
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
function validateDate(field, value) {
    // `date`-format params are typed as `Date` (the client serializes them to
    // YYYY-MM-DD on the wire), but a caller may also pass a preformatted string.
    const asString = value instanceof Date ? value.toISOString().slice(0, 10) : value;
    if (!DATE_RE.test(asString) || Number.isNaN(Date.parse(asString))) {
        throw new errors_1.SdkValidationError(field, "format:date", `Validation failed for '${field}': must be a valid date (YYYY-MM-DD)`);
    }
}

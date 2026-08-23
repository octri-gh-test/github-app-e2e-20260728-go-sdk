import { SdkValidationError } from "./errors";

export function validateEnum<T>(field: string, value: T, allowed: readonly T[]): void {
  if (!allowed.includes(value)) {
    throw new SdkValidationError(
      field,
      "enum",
      `Validation failed for '${field}': must be one of ${allowed.join(", ")}`,
      { allowed },
    );
  }
}

export interface RangeOptions {
  min?: number;
  max?: number;
  exclusiveMin?: number;
  exclusiveMax?: number;
  multipleOf?: number;
}

export function validateRange(field: string, value: number, opts: RangeOptions): void {
  if (opts.min !== undefined && value < opts.min) {
    throw new SdkValidationError(field, "range", `Validation failed for '${field}': must be >= ${opts.min}`, { min: opts.min });
  }
  if (opts.max !== undefined && value > opts.max) {
    throw new SdkValidationError(field, "range", `Validation failed for '${field}': must be <= ${opts.max}`, { max: opts.max });
  }
  if (opts.exclusiveMin !== undefined && value <= opts.exclusiveMin) {
    throw new SdkValidationError(field, "range", `Validation failed for '${field}': must be > ${opts.exclusiveMin}`, { min: opts.exclusiveMin, exclusive: { min: true } });
  }
  if (opts.exclusiveMax !== undefined && value >= opts.exclusiveMax) {
    throw new SdkValidationError(field, "range", `Validation failed for '${field}': must be < ${opts.exclusiveMax}`, { max: opts.exclusiveMax, exclusive: { max: true } });
  }
  if (opts.multipleOf !== undefined && opts.multipleOf !== 0 && value % opts.multipleOf !== 0) {
    throw new SdkValidationError(field, "range", `Validation failed for '${field}': must be a multiple of ${opts.multipleOf}`);
  }
}

export interface LengthOptions { min?: number; max?: number }

export function validateLength(field: string, value: string, opts: LengthOptions): void {
  if (opts.min !== undefined && value.length < opts.min) {
    throw new SdkValidationError(field, "length", `Validation failed for '${field}': length must be >= ${opts.min}`, { min: opts.min });
  }
  if (opts.max !== undefined && value.length > opts.max) {
    throw new SdkValidationError(field, "length", `Validation failed for '${field}': length must be <= ${opts.max}`, { max: opts.max });
  }
}

export function validateItems<T>(field: string, value: readonly T[], opts: LengthOptions): void {
  if (opts.min !== undefined && value.length < opts.min) {
    throw new SdkValidationError(field, "items", `Validation failed for '${field}': must have at least ${opts.min} items`, { min: opts.min });
  }
  if (opts.max !== undefined && value.length > opts.max) {
    throw new SdkValidationError(field, "items", `Validation failed for '${field}': must have at most ${opts.max} items`, { max: opts.max });
  }
}

export function validatePattern(field: string, value: string, pattern: string): void {
  if (!new RegExp(pattern).test(value)) {
    throw new SdkValidationError(field, "pattern", `Validation failed for '${field}': must match pattern ${pattern}`, { pattern });
  }
}

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
export function validateDate(field: string, value: string | Date): void {
  // `date`-format params are typed as `Date` (the client serializes them to
  // YYYY-MM-DD on the wire), but a caller may also pass a preformatted string.
  const asString = value instanceof Date ? value.toISOString().slice(0, 10) : value;
  if (!DATE_RE.test(asString) || Number.isNaN(Date.parse(asString))) {
    throw new SdkValidationError(field, "format:date", `Validation failed for '${field}': must be a valid date (YYYY-MM-DD)`);
  }
}

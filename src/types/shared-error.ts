import type { ApiError, Meta } from "./shared";

export type ErrorCode =
  | "already_canceled"
  | "already_refunded"
  | "authentication_failed"
  | "blocked_card"
  | "canceled"
  | "declined"
  | "declined_not_retryable"
  | "expired_card"
  | "fraud"
  | "invalid_amount"
  | "invalid_payment_details"
  | "issuer_unavailable"
  | "not_enough_balance"
  | "preferred_network_not_supported"
  | "prepaid_card_not_supported"
  | "psp_error"
  | "redacted_payment_method"
  | "system_error"
  | "transaction_not_permitted"
  | "unknown"
  | (string & {});

/**
 * Typed representation of the `ErrorItem` API schema.
 */
export interface ErrorItem {
  /**
   * Field where validation error occurred.
   */
  field: string;
  /**
   * Information about how the field failed validation.
   */
  message: string;
}

/**
 * An error occurred. Check the `type`, `code`, and `detail` in the returned error object for more information.
 *
 * Validation errors include an array of `errors` with information about which fields failed validation.
 */
export interface ErrorResponse {
  /**
   * Represents an error.
   */
  error: ApiError;
  /**
   * Information about this response.
   */
  meta: Meta;
}

export type ErrorResponseType = "request_error" | "api_error" | (string & {});

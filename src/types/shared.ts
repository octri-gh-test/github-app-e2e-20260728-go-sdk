import type { Card } from "./shared-card";

import type { CountryCode } from "./shared-country";

import type { ErrorItem, ErrorResponseType } from "./shared-error";

import type { KoreaLocalUnderlyingDetails } from "./shared-korea";

import type { Money } from "./shared-money";

import type { SouthKoreaLocalCard } from "./shared-south";

import type { TransactionPaymentMethodType, TransactionPaypal } from "./shared-transaction.part001";

/**
 * Represents an error.
 */
export interface ApiError {
  /**
   * Type of error encountered.
   */
  type: ErrorResponseType;
  /**
   * Short snake case string that describes this error. Use to search the error reference.
   */
  code: string;
  /**
   * Some information about what went wrong as a human-readable string.
   */
  detail: string;
  /**
   * Link to a page in the error reference for this specific error.
   */
  documentationUrl: string;
  /**
   * List of validation errors. Only returned when there's a validation error.
   */
  errors?: ErrorItem[];
}

export type CollectionMode = "automatic" | "manual" | (string & {});

export type CreatedAt = Date;

/**
 * Your own structured key-value data.

 * @example {"customer_reference_id":"abcd1234"}
 */
export type CustomData = Record<string, unknown>;

export type Disposition = "attachment" | "inline" | (string & {});

export type DocumentNumber = string;

/**
 * Typed representation of the `Duration2` API schema.
 */
export interface Duration2 {
  /**
   * Unit of time.
   */
  interval: DurationInterval;
  /**
   * Amount of time.
   */
  frequency: number;
}

export type DurationInterval = "day" | "week" | "month" | "year" | (string & {});

export type Email = string;

export type EmptyString = string;

export type ExternalId = string;

export type ImageUrl = string;

/**
 * Import information for this entity. `null` if this entity is not imported.
 */
export interface ImportMeta {
  /**
   * Optional API value serialized in the `external_id` wire field.
   */
  externalId?: ExternalId | null;
  /**
   * Name of the platform or provider where this entity was imported from.
   */
  importedFrom: string;
}

/**
 * Information about this response.
 */
export interface Meta {
  /**
   * Unique ID for the request relating to this response. Provide this when contacting Paddle support about a specific request.
   */
  requestId: string;
}

/**
 * Information about the payment method used for a payment attempt.
 */
export interface MethodDetails {
  /**
   * Type of payment method used for this payment attempt.
   */
  type: TransactionPaymentMethodType;
  /**
   * Required API value serialized in the `underlying_details` wire field.
   */
  underlyingDetails: UnderlyingDetails | null;
  /**
   * Information about the Korean credit or debit card used to pay. `null` unless `type` is `south_korea_local_card`.
   */
  southKoreaLocalCard: SouthKoreaLocalCard | null;
  /**
   * Information about the credit or debit card used to pay. `null` unless `type` is `card`.
   */
  card: Card | null;
  /**
   * Information about the PayPal account used to pay. `null` unless `type` is `paypal`.
   */
  paypal: TransactionPaypal | null;
}

export type Name = string;

export type NotificationSettingId = string;

/**
 * Information about this response.
 */
export interface PaginatedMeta {
  /**
   * Unique ID for the request relating to this response. Provide this when contacting Paddle support about a specific request.
   */
  requestId: string;
  /**
   * Keys used for working with paginated results.
   */
  pagination: Pagination;
}

/**
 * Keys used for working with paginated results.
 */
export interface Pagination {
  /**
   * Number of entities per page for this response. May differ from the number requested if the requested number is greater than the maximum.
   */
  perPage: number;
  /**
   * URL containing the query parameters of the original request, along with the `after` parameter that marks the starting point of the next page. Always returned, even if `has_more` is `false`.
   */
  next: string;
  /**
   * Whether this response has another page.
   */
  hasMore: boolean;
  /**
   * Estimated number of entities for this response.
   *
   * For datasets with 100,000 or fewer matches, returns the exact count. For datasets with more than 100,000 matches, returns `100001` to indicate that more than 100,000 entities match. Returns `-1` when counting is skipped or couldn't be calculated.
   *
   * Use `has_more` and `next` to page through all results rather than relying on `estimated_total` for an exact count.
   */
  estimatedTotal?: number;
}

export type PublicTransactionOrigin =
  | "api"
  | "subscription_charge"
  | "subscription_payment_method_change"
  | "subscription_recurring"
  | "subscription_update"
  | "web"
  | (string & {});

export type RequestId = string;

export type SubscriptionId = string;

/**
 * Typed representation of the `TimePeriod` API schema.
 */
export interface TimePeriod {
  /**
   * RFC 3339 datetime string of when this period starts.
   */
  startsAt: Timestamp;
  /**
   * RFC 3339 datetime string of when this period ends.
   */
  endsAt: Timestamp;
}

export type Timestamp = Date;

/**
 * Breakdown of a charge in the lowest denomination of a currency (e.g. cents for USD).
 */
export interface Totals {
  /**
   * Subtotal before discount, tax, and deductions. If an item, unit price multiplied by quantity.
   */
  subtotal: string;
  /**
   * Total discount as a result of any discounts applied.
   *
   * Except for percentage discounts, Paddle applies tax to discounts based on the line item `price.tax_mode`. If `price.tax_mode` for a line item is `internal`, Paddle removes tax from the discount applied.
   */
  discount: string;
  /**
   * Total tax on the subtotal.
   */
  tax: string;
  /**
   * Total after discount and tax.
   */
  total: string;
}

/**
 * Information about the underlying payment method used to pay. Populated for payment methods that offer multiple payment options, like `korea_local`. Deprecated - use top-level type objects instead.
 */
export interface UnderlyingDetails {
  /**
   * Required API value serialized in the `korea_local` wire field.
   */
  koreaLocal: KoreaLocalUnderlyingDetails | null;
}

/**
 * Typed representation of the `UnitPriceOverride` API schema.
 */
export interface UnitPriceOverride {
  /**
   * Supported two-letter ISO 3166-1 alpha-2 country code. Customers located in the listed countries are charged the override price.
   */
  countryCodes: CountryCode[];
  /**
   * Override price. This price applies to customers located in the countries for this unit price override.
   */
  unitPrice: Money;
}

export type UpdatedAt = Date;

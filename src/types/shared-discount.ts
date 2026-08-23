import type { CreatedAt, CustomData, ImportMeta, Timestamp, UpdatedAt } from "./shared";

import type { CurrencyCode } from "./shared-currency";

import type { Status } from "./shared-status";

/**
 * Represents a discount entity.
 */
export interface Discount {
  /**
   * Required API value serialized in the `id` wire field.
   */
  id: DiscountId;
  /**
   * Required API value serialized in the `status` wire field.
   */
  status: DiscountStatus;
  /**
   * Short description for this discount for your reference. Not shown to customers.
   */
  description: string;
  /**
   * Whether this discount can be redeemed by customers at checkout (`true`) or not (`false`).
   */
  enabledForCheckout: boolean;
  /**
   * Unique code that customers can use to redeem this discount at checkout. Not case-sensitive.
   */
  code: DiscountCode | null;
  /**
   * Type of discount. Determines how this discount impacts the checkout or transaction total.
   */
  type: DiscountType;
  /**
   * Required API value serialized in the `mode` wire field.
   */
  mode: DiscountMode;
  /**
   * Amount to discount by. For `percentage` discounts, must be an amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts, amount in the lowest denomination for a currency.
   */
  amount: string;
  /**
   * Supported three-letter ISO 4217 currency code. Required where discount type is `flat` or `flat_per_seat`.
   */
  currencyCode: CurrencyCode | null;
  /**
   * Whether this discount applies for multiple subscription billing periods (`true`) or not (`false`).
   */
  recur: boolean;
  /**
   * Number of subscription billing periods that this discount recurs for. Requires `recur`. `null` if this discount recurs forever.
   *
   * Subscription renewals, midcycle changes, and one-time charges billed to a subscription aren't considered a redemption. `times_used` is not incremented in these cases.
   */
  maximumRecurringIntervals: number | null;
  /**
   * Maximum number of times this discount can be redeemed. This is an overall limit for this discount, rather than a per-customer limit. `null` if this discount can be redeemed an unlimited amount of times.
   *
   * Paddle counts a usage as a redemption on a checkout, transaction, or the initial application against a subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.
   */
  usageLimit: number | null;
  /**
   * Product or price IDs that this discount is for. When including a product ID, all prices for that product can be discounted. `null` if this discount applies to all products and prices.
   */
  restrictTo: DiscountRestrictTo[] | null;
  /**
   * RFC 3339 datetime string of when this discount expires. Discount can no longer be redeemed after this date has elapsed. `null` if this discount can be redeemed forever.
   *
   * Expired discounts can't be redeemed against transactions or checkouts, but can be applied when updating subscriptions.
   */
  expiresAt: Timestamp | null;
  /**
   * Required API value serialized in the `custom_data` wire field.
   */
  customData: CustomData | null;
  /**
   * How many times this discount has been redeemed. Automatically incremented by Paddle.
   *
   * Paddle counts a usage as a redemption on a checkout, transaction, or subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.
   */
  timesUsed: number;
  /**
   * Paddle ID for the discount group related to this discount, prefixed with `dsg_`. `null` if not in a discount group.
   */
  discountGroupId: DiscountGroupId | null;
  /**
   * Required API value serialized in the `created_at` wire field.
   */
  createdAt: CreatedAt;
  /**
   * Required API value serialized in the `updated_at` wire field.
   */
  updatedAt: UpdatedAt;
  /**
   * Import information for this entity. `null` if this entity is not imported.
   */
  importMeta: ImportMeta | null;
}

export type DiscountCode = string;

/**
 * Represents a discount group entity.
 */
export interface DiscountGroup {
  /**
   * Required API value serialized in the `id` wire field.
   */
  id: DiscountGroupId;
  /**
   * Unique name of this discount group, typically something short and memorable for categorization. Not shown to customers.
   */
  name: string;
  /**
   * Whether this entity can be used in Paddle.
   */
  status: Status;
  /**
   * Required API value serialized in the `created_at` wire field.
   */
  createdAt: CreatedAt;
  /**
   * Required API value serialized in the `updated_at` wire field.
   */
  updatedAt: UpdatedAt;
  /**
   * Import information for this entity. `null` if this entity is not imported.
   */
  importMeta: ImportMeta | null;
}

export type DiscountGroupId = string;

export type DiscountId = string;

export type DiscountMode = "standard" | "custom" | (string & {});

export type DiscountRestrictTo = string;

export type DiscountStatus = "active" | "archived" | (string & {});

export type DiscountType = "flat" | "flat_per_seat" | "percentage" | (string & {});

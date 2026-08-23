import type { CollectionMode, CustomData, Timestamp } from "./shared";

import type { AddressId } from "./shared-address";

import type { BillingDetailsUpdate } from "./shared-billing";

import type { BusinessId } from "./shared-business";

import type { CurrencyCode } from "./shared-currency";

import type { CustomerId } from "./shared-customer";

import type { DiscountId } from "./shared-discount";

import type { PriceId } from "./shared-price";

import type { EffectiveFrom } from "./subscriptions-effective";

import type {
  SubscriptionItemCreateWithPrice,
  SubscriptionItemCreateWithPriceAndProduct,
} from "./subscriptions-subscription-item";

import type { SubscriptionOnPaymentFailure } from "./subscriptions-subscription-on";

/**
 * Represents a subscription entity when updating subscriptions.
 */
export interface SubscriptionUpdate {
  /**
   * Paddle ID of the customer that this subscription is for, prefixed with `ctm_`. Include to change the customer for a subscription.
   */
  customerId?: CustomerId;
  /**
   * Paddle ID of the address that this subscription is for, prefixed with `add_`. Include to change the address for a subscription.
   */
  addressId?: AddressId;
  /**
   * Paddle ID of the business that this subscription is for, prefixed with `biz_`. Include to change the business for a subscription.
   */
  businessId?: BusinessId | null;
  /**
   * Supported three-letter ISO 4217 currency code. Include to change the currency that a subscription bills in. When changing `collection_mode` to `manual`, you may need to change currency code to `USD`, `EUR`, or `GBP`.
   */
  currencyCode?: CurrencyCode;
  /**
   * RFC 3339 datetime string of when this subscription is next scheduled to be billed. Include to change the next billing date.
   */
  nextBilledAt?: Timestamp;
  /**
   * Details of the discount applied to this subscription. Include to add a discount to a subscription. `null` to remove a discount.
   */
  discount?: SubscriptionUpdateDiscount | null;
  /**
   * How payment is collected for transactions created for this subscription. `automatic` for checkout, `manual` for invoices.
   */
  collectionMode?: CollectionMode;
  /**
   * Details for invoicing. Required if `collection_mode` is `manual`. `null` if changing `collection_mode` to `automatic`.
   */
  billingDetails?: BillingDetailsUpdate | null;
  /**
   * Change that's scheduled to be applied to a subscription. When updating, you may only set to `null` to remove a scheduled change. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes.
   */
  scheduledChange?: null;
  /**
   * List of items on this subscription. Only recurring items may be added. Send the complete list of items that should be on this subscription, including existing items to retain.
   */
  items?: SubscriptionUpdateItems[];
  /**
   * Your own structured key-value data.
   */
  customData?: CustomData | null;
  /**
   * How Paddle should handle proration calculation for changes made to a subscription or its items. Required when making
   * changes that impact billing.
   *
   * For automatically-collected subscriptions, responses may take longer than usual if a proration billing mode that
   * collects for payment immediately is used.
   */
  prorationBillingMode?: SubscriptionUpdateProrationBillingMode;
  /**
   * Optional API value serialized in the `on_payment_failure` wire field.
   */
  onPaymentFailure?: SubscriptionOnPaymentFailure;
}

/**
 * Details of the discount applied to this subscription. Include to add a discount to a subscription. `null` to remove a discount.
 */
export interface SubscriptionUpdateDiscount {
  /**
   * Unique Paddle ID for this discount, prefixed with `dsc_`.
   */
  id: DiscountId;
  /**
   * When this discount should take effect from.
   */
  effectiveFrom: EffectiveFrom;
}

/**
 * Typed representation of the `SubscriptionUpdateItem` API schema.
 */
export interface SubscriptionUpdateItem {
  /**
   * Paddle ID for the price to add to this subscription, prefixed with `pri_`.
   */
  priceId: PriceId;
  /**
   * Quantity of this item to add to the subscription. If updating an existing item and not changing the quantity, you may omit `quantity`.
   */
  quantity?: number;
}

export type SubscriptionUpdateItems =
  | SubscriptionUpdateItem
  | SubscriptionItemCreateWithPrice
  | SubscriptionItemCreateWithPriceAndProduct;

export type SubscriptionUpdateProrationBillingMode =
  | "prorated_immediately"
  | "prorated_next_billing_period"
  | "full_immediately"
  | "full_next_billing_period"
  | "do_not_bill"
  | (string & {});

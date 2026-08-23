import type {
  CollectionMode,
  CreatedAt,
  CustomData,
  DocumentNumber,
  Duration2,
  SubscriptionId,
  TimePeriod,
  Timestamp,
  UpdatedAt,
} from "./shared";

import type { Address, AddressId } from "./shared-address";

import type { Adjustment } from "./shared-adjustment";

import type { BillingDetails } from "./shared-billing";

import type { Business, BusinessId } from "./shared-business";

import type { CurrencyCode } from "./shared-currency";

import type { Customer, CustomerId } from "./shared-customer";

import type { Discount, DiscountId } from "./shared-discount";

import type { PaymentMethodType } from "./shared-payment";

import type {
  TransactionAdjustmentsTotalsInclude,
  TransactionCheckout,
  TransactionDetails,
  TransactionId,
  TransactionItem,
  TransactionOrigin,
  TransactionPaymentAttempt,
  TransactionPreviewDetails,
  TransactionStatus,
} from "./shared-transaction.part001";

import type { ImportMetaSubscription, StatusSubscription } from "./subscriptions";

import type { AdjustmentPreview } from "./subscriptions-adjustment";

import type { EffectiveFrom } from "./subscriptions-effective";

import type { ItemSubscription } from "./subscriptions-item";

import type { SubscriptionConsentRequirement } from "./subscriptions-subscription-consent";

import type { SubscriptionDiscount } from "./subscriptions-subscription-discount";

import type { SubscriptionOnResume } from "./subscriptions-subscription-on";

import type { SubscriptionScheduledChange } from "./subscriptions-subscription-scheduled";

import type { UpdateSummary } from "./subscriptions-update";

/**
 * Represents a subscription entity.
 */
export interface Subscription {
  /**
   * Required API value serialized in the `id` wire field.
   */
  id: SubscriptionId;
  /**
   * Required API value serialized in the `status` wire field.
   */
  status: StatusSubscription;
  /**
   * Paddle ID of the customer that this subscription is for, prefixed with `ctm_`.
   */
  customerId: CustomerId;
  /**
   * Paddle ID of the address that this subscription is for, prefixed with `add_`.
   */
  addressId: AddressId;
  /**
   * Paddle ID of the business that this subscription is for, prefixed with `biz_`.
   */
  businessId: BusinessId | null;
  /**
   * Supported three-letter ISO 4217 currency code. Transactions for this subscription are created in this currency. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.
   */
  currencyCode: CurrencyCode;
  /**
   * Required API value serialized in the `created_at` wire field.
   */
  createdAt: CreatedAt;
  /**
   * Required API value serialized in the `updated_at` wire field.
   */
  updatedAt: UpdatedAt;
  /**
   * RFC 3339 datetime string of when this subscription started. This may be different from `first_billed_at` if the subscription started in trial.
   */
  startedAt: Timestamp | null;
  /**
   * RFC 3339 datetime string of when this subscription was first billed. This may be different from `started_at` if the subscription started in trial.
   */
  firstBilledAt: Timestamp | null;
  /**
   * RFC 3339 datetime string of when this subscription is next scheduled to be billed.
   */
  nextBilledAt: Timestamp | null;
  /**
   * RFC 3339 datetime string of when this subscription was paused. Set automatically by Paddle when the pause subscription operation is used. `null` if not paused.
   */
  pausedAt: Timestamp | null;
  /**
   * RFC 3339 datetime string of when this subscription was canceled. Set automatically by Paddle when the cancel subscription operation is used. `null` if not canceled.
   */
  canceledAt: Timestamp | null;
  /**
   * Details of the discount applied to this subscription.
   */
  discount: SubscriptionDiscount | null;
  /**
   * How payment is collected for transactions created for this subscription. `automatic` for checkout, `manual` for invoices.
   */
  collectionMode: CollectionMode;
  /**
   * Details for invoicing. Required if `collection_mode` is `manual`.
   */
  billingDetails: BillingDetails | null;
  /**
   * Current billing period for this subscription. Set automatically by Paddle based on the billing cycle. `null` for `paused` and `canceled` subscriptions.
   */
  currentBillingPeriod: TimePeriod | null;
  /**
   * How often this subscription renews. Set automatically by Paddle based on the prices on this subscription.
   */
  billingCycle: Duration2;
  /**
   * Change that's scheduled to be applied to a subscription. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes. `null` if no scheduled changes.
   */
  scheduledChange: SubscriptionScheduledChange | null;
  /**
   * Required API value serialized in the `management_urls` wire field.
   */
  managementUrls: SubscriptionManagementUrls;
  /**
   * List of items on this subscription. Only recurring items are returned.
   */
  items: ItemSubscription[];
  /**
   * Your own structured key-value data.
   */
  customData: CustomData | null;
  /**
   * Import information for this entity. `null` if this entity is not imported.
   */
  importMeta: ImportMetaSubscription | null;
  /**
   * List of active consent requirements for the subscription's current billing period.
   */
  consentRequirements: SubscriptionConsentRequirement[];
}

/**
 * Typed representation of the `SubscriptionCancel` API schema.
 */
export interface SubscriptionCancel {
  /**
   * Optional API value serialized in the `effective_from` wire field.
   */
  effectiveFrom?: EffectiveFrom | null;
}

export type SubscriptionIncludeEnum =
  | "next_transaction"
  | "recurring_transaction_details"
  | (string & {});

/**
 * Represents a subscription entity with included entities.
 */
export interface SubscriptionIncludes {
  /**
   * Required API value serialized in the `id` wire field.
   */
  id: SubscriptionId;
  /**
   * Required API value serialized in the `status` wire field.
   */
  status: StatusSubscription;
  /**
   * Paddle ID of the customer that this subscription is for, prefixed with `ctm_`.
   */
  customerId: CustomerId;
  /**
   * Paddle ID of the address that this subscription is for, prefixed with `add_`.
   */
  addressId: AddressId;
  /**
   * Paddle ID of the business that this subscription is for, prefixed with `biz_`.
   */
  businessId: BusinessId | null;
  /**
   * Supported three-letter ISO 4217 currency code. Transactions for this subscription are created in this currency. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.
   */
  currencyCode: CurrencyCode;
  /**
   * Required API value serialized in the `created_at` wire field.
   */
  createdAt: CreatedAt;
  /**
   * Required API value serialized in the `updated_at` wire field.
   */
  updatedAt: UpdatedAt;
  /**
   * RFC 3339 datetime string of when this subscription started. This may be different from `first_billed_at` if the subscription started in trial.
   */
  startedAt: Timestamp | null;
  /**
   * RFC 3339 datetime string of when this subscription was first billed. This may be different from `started_at` if the subscription started in trial.
   */
  firstBilledAt: Timestamp | null;
  /**
   * RFC 3339 datetime string of when this subscription is next scheduled to be billed.
   */
  nextBilledAt: Timestamp | null;
  /**
   * RFC 3339 datetime string of when this subscription was paused. Set automatically by Paddle when the pause subscription operation is used. `null` if not paused.
   */
  pausedAt: Timestamp | null;
  /**
   * RFC 3339 datetime string of when this subscription was canceled. Set automatically by Paddle when the cancel subscription operation is used. `null` if not canceled.
   */
  canceledAt: Timestamp | null;
  /**
   * Details of the discount applied to this subscription.
   */
  discount: SubscriptionDiscount | null;
  /**
   * How payment is collected for transactions created for this subscription. `automatic` for checkout, `manual` for invoices.
   */
  collectionMode: CollectionMode;
  /**
   * Details for invoicing. Required if `collection_mode` is `manual`.
   */
  billingDetails: BillingDetails | null;
  /**
   * Current billing period for this subscription. Set automatically by Paddle based on the billing cycle. `null` for `paused` and `canceled` subscriptions.
   */
  currentBillingPeriod: TimePeriod | null;
  /**
   * How often this subscription renews. Set automatically by Paddle based on the prices on this subscription.
   */
  billingCycle: Duration2;
  /**
   * Change that's scheduled to be applied to a subscription. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes. `null` if no scheduled changes.
   */
  scheduledChange: SubscriptionScheduledChange | null;
  /**
   * Required API value serialized in the `management_urls` wire field.
   */
  managementUrls: SubscriptionManagementUrls;
  /**
   * List of items on this subscription. Only recurring items are returned.
   */
  items: ItemSubscription[];
  /**
   * Your own structured key-value data.
   */
  customData: CustomData | null;
  /**
   * Import information for this entity. `null` if this entity is not imported.
   */
  importMeta: ImportMetaSubscription | null;
  /**
   * List of active consent requirements for the subscription's current billing period.
   */
  consentRequirements: SubscriptionConsentRequirement[];
  /**
   * Preview of the next transaction for this subscription. May include prorated charges that aren't yet billed and one-time charges. Returned when the `include` parameter is used with the `next_transaction` value. `null` if the subscription is scheduled to cancel or pause.
   */
  nextTransaction?: SubscriptionNextTransaction | null;
  /**
   * Preview of the recurring transaction for this subscription. This is what the customer can expect to be billed when there are no prorated or one-time charges. Returned when the `include` parameter is used with the `recurring_transaction_details` value.
   */
  recurringTransactionDetails?: TransactionPreviewDetails;
}

/**
 * Customer portal deep links for this subscription.
 *
 * Authenticated links are only returned when your API key has Customer portal session (Write) permission. For security, the `token` appended to authenticated links is temporary. You shouldn't store them.
 */
export interface SubscriptionManagementUrls {
  /**
   * Link to the page for this subscription in the customer portal with the payment method update form pre-opened. Use as part of workflows to let customers update their payment details. `null` for manually-collected subscriptions.
   */
  updatePaymentMethod: string | null;
  /**
   * Link to the page for this subscription in the customer portal with the subscription cancellation form pre-opened. Use as part of cancel subscription workflows.
   */
  cancel: string;
}

/**
 * Preview of the next transaction for this subscription. May include prorated charges that aren't yet billed and one-time charges. `null` if the subscription is scheduled to cancel or pause.
 */
export interface SubscriptionNextTransaction {
  /**
   * Billing period for the next transaction.
   */
  billingPeriod: TimePeriod;
  /**
   * Calculated totals for a transaction preview, including discounts, tax, and currency conversion. Considered the source of truth for totals on a transaction preview.
   */
  details: TransactionPreviewDetails;
  /**
   * Preview of adjustments for the next transaction.
   */
  adjustments: AdjustmentPreview[];
}

/**
 * Typed representation of the `SubscriptionPause` API schema.
 */
export interface SubscriptionPause {
  /**
   * Optional API value serialized in the `effective_from` wire field.
   */
  effectiveFrom?: EffectiveFrom | null;
  /**
   * RFC 3339 datetime string of when the paused subscription should resume. Omit to pause indefinitely until resumed.
   */
  resumeAt?: Timestamp | null;
  /**
   * Optional API value serialized in the `on_resume` wire field.
   */
  onResume?: SubscriptionOnResume;
}

/**
 * Represents a subscription preview when previewing a subscription.
 */
export interface SubscriptionPreview {
  /**
   * Required API value serialized in the `status` wire field.
   */
  status: StatusSubscription;
  /**
   * Paddle ID of the customer that this subscription is for, prefixed with `ctm_`.
   */
  customerId: CustomerId;
  /**
   * Paddle ID of the address that this subscription is for, prefixed with `add_`.
   */
  addressId: AddressId;
  /**
   * Paddle ID of the business that this subscription is for, prefixed with `biz_`.
   */
  businessId: BusinessId | null;
  /**
   * Supported three-letter ISO 4217 currency code. Transactions for this subscription are created in this currency. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.
   */
  currencyCode: CurrencyCode;
  /**
   * Required API value serialized in the `created_at` wire field.
   */
  createdAt: CreatedAt;
  /**
   * Required API value serialized in the `updated_at` wire field.
   */
  updatedAt: UpdatedAt;
  /**
   * RFC 3339 datetime string of when this subscription started. This may be different from `first_billed_at` if the subscription started in trial.
   */
  startedAt: Timestamp | null;
  /**
   * RFC 3339 datetime string of when this subscription was first billed. This may be different from `started_at` if the subscription started in trial.
   */
  firstBilledAt: Timestamp | null;
  /**
   * RFC 3339 datetime string of when this subscription is next scheduled to be billed.
   */
  nextBilledAt: Timestamp | null;
  /**
   * RFC 3339 datetime string of when this subscription was paused. Set automatically by Paddle when the pause subscription operation is used. `null` if not paused.
   */
  pausedAt: Timestamp | null;
  /**
   * RFC 3339 datetime string of when this subscription was canceled. Set automatically by Paddle when the cancel subscription operation is used. `null` if not canceled.
   */
  canceledAt: Timestamp | null;
  /**
   * Details of the discount applied to this subscription.
   */
  discount: SubscriptionDiscount | null;
  /**
   * How payment is collected for transactions created for this subscription. `automatic` for checkout, `manual` for invoices.
   */
  collectionMode: CollectionMode;
  /**
   * Details for invoicing. Required if `collection_mode` is `manual`.
   */
  billingDetails: BillingDetails | null;
  /**
   * Current billing period for this subscription. Set automatically by Paddle based on the billing cycle. `null` for `paused` and `canceled` subscriptions.
   */
  currentBillingPeriod: TimePeriod | null;
  /**
   * How often this subscription renews. Set automatically by Paddle based on the prices on this subscription.
   */
  billingCycle: Duration2;
  /**
   * Change that's scheduled to be applied to a subscription. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes. `null` if no scheduled changes.
   */
  scheduledChange: SubscriptionScheduledChange | null;
  /**
   * Required API value serialized in the `management_urls` wire field.
   */
  managementUrls: SubscriptionManagementUrls;
  /**
   * List of items on this subscription. Only recurring items are returned.
   */
  items: ItemSubscription[];
  /**
   * Your own structured key-value data.
   */
  customData: CustomData | null;
  /**
   * Preview of the immediate transaction created as a result of changes to the subscription. Returns a complete object where `proration_billing_mode` is `prorated_immediately` or `full_immediately`; `null` otherwise.
   */
  immediateTransaction: SubscriptionNextTransaction | null;
  /**
   * Preview of the next transaction for this subscription. Includes charges created where `proration_billing_mode` is `prorated_next_billing_period` or `full_next_billing_period`, as well as one-time charges. `null` if the subscription is scheduled to cancel or pause.
   */
  nextTransaction: SubscriptionNextTransaction | null;
  /**
   * Preview of the recurring transaction for this subscription. This is what the customer can expect to be billed when there are no prorated or one-time charges.
   */
  recurringTransactionDetails: TransactionPreviewDetails;
  /**
   * Required API value serialized in the `update_summary` wire field.
   */
  updateSummary: UpdateSummary | null;
  /**
   * Import information for this entity. `null` if this entity is not imported.
   */
  importMeta: ImportMetaSubscription | null;
  /**
   * List of active consent requirements for the subscription's current billing period.
   */
  consentRequirements: SubscriptionConsentRequirement[];
}

export type SubscriptionStatusQuery =
  | "active"
  | "canceled"
  | "past_due"
  | "paused"
  | "trialing"
  | (string & {});

/**
 * Typed representation of the `SubscriptionTransactionIncludes` API schema.
 */
export interface SubscriptionTransactionIncludes {
  /**
   * Required API value serialized in the `id` wire field.
   */
  id: TransactionId;
  /**
   * Status of this transaction. You may set a transaction to `billed` or `canceled`, other statuses are set automatically by Paddle. Automatically-collected transactions may return `completed` if payment is captured successfully, or `past_due` if payment failed.
   */
  status: TransactionStatus;
  /**
   * Paddle ID of the customer that this transaction is for, prefixed with `ctm_`.
   */
  customerId: CustomerId | null;
  /**
   * Paddle ID of the address that this transaction is for, prefixed with `add_`.
   */
  addressId: AddressId | null;
  /**
   * Paddle ID of the business that this transaction is for, prefixed with `biz_`.
   */
  businessId: BusinessId | null;
  /**
   * Your own structured key-value data.
   */
  customData: CustomData | null;
  /**
   * Supported three-letter ISO 4217 currency code. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.
   */
  currencyCode: CurrencyCode;
  /**
   * Describes how this transaction was created.
   */
  origin: TransactionOrigin;
  /**
   * Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.
   */
  subscriptionId: SubscriptionId | null;
  /**
   * Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.
   */
  invoiceId: string | null;
  /**
   * Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.
   */
  invoiceNumber: DocumentNumber | null;
  /**
   * How payment is collected for this transaction. `automatic` for checkout, `manual` for invoices.
   */
  collectionMode: CollectionMode;
  /**
   * Paddle ID of the discount applied to this transaction, prefixed with `dsc_`.
   */
  discountId: DiscountId | null;
  /**
   * Details for invoicing. Required if `collection_mode` is `manual`.
   */
  billingDetails: BillingDetails | null;
  /**
   * Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.
   */
  billingPeriod: TimePeriod | null;
  /**
   * List of items on this transaction. For calculated totals, use `details.line_items`.
   */
  items: TransactionItem[];
  /**
   * Required API value serialized in the `details` wire field.
   */
  details: TransactionDetails;
  /**
   * List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.
   */
  payments: TransactionPaymentAttempt[];
  /**
   * Required API value serialized in the `checkout` wire field.
   */
  checkout: TransactionCheckout | null;
  /**
   * Required API value serialized in the `created_at` wire field.
   */
  createdAt: CreatedAt;
  /**
   * Required API value serialized in the `updated_at` wire field.
   */
  updatedAt: UpdatedAt;
  /**
   * RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.
   */
  billedAt: Timestamp | null;
  /**
   * RFC 3339 datetime string of when a transaction was revised. Revisions describe an update to customer information for a billed or completed transaction. `null` if not revised. Set automatically by Paddle.
   */
  revisedAt: Timestamp | null;
  /**
   * Related customer for this transaction. Only returned if the API key has a Customers (Read) permission.
   */
  customer?: Customer;
  /**
   * Related address for this transaction. Only returned if the API key has an Addresses (Read) permission.
   */
  address?: Address;
  /**
   * Related business for this transaction. Only returned if a business exists for this transaction and the API key has a Businesses (Read) permission.
   */
  business?: Business;
  /**
   * Related discount for this transaction. Only returned if a discount exists for this transaction and the API key has a Discounts (Read) permission.
   */
  discount?: Discount;
  /**
   * Related adjustments for this transaction. Only returned if adjustments exist for this transaction and the API key has an Adjustments (Read) permission.
   */
  adjustments: Adjustment[];
  /**
   * Object containing totals for all adjustments on this transaction. Only returned if the API key has an Adjustments (Read) permission.
   */
  adjustmentsTotals?: TransactionAdjustmentsTotalsInclude;
  /**
   * List of payment methods available for this transaction.
   */
  availablePaymentMethods: PaymentMethodType[];
}

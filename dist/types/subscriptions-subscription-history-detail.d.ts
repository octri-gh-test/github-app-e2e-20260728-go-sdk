import type { CollectionMode, CustomData, TimePeriod, Timestamp } from "./shared";
import type { Address } from "./shared-address";
import type { BillingDetails } from "./shared-billing";
import type { Business } from "./shared-business";
import type { CurrencyCode } from "./shared-currency";
import type { Customer } from "./shared-customer";
import type { Duration } from "./shared-duration";
import type { Price } from "./shared-price";
import type { TransactionId } from "./shared-transaction";
import type { StatusSubscription } from "./subscriptions";
import type { SubscriptionConsentRequirement } from "./subscriptions-subscription-consent";
import type { SubscriptionHistoryCanceledEffectiveFrom, SubscriptionHistoryItemUpdateSummary, SubscriptionHistoryOneOffChargeAppliedEffectiveFrom, SubscriptionHistoryPausedEffectiveFrom, SubscriptionHistoryPaymentAttemptedOperation } from "./subscriptions-subscription-history";
import type { SubscriptionHistoryDiscount } from "./subscriptions-subscription-history-discount";
import type { SubscriptionOnPaymentFailure, SubscriptionOnResume } from "./subscriptions-subscription-on";
import type { SubscriptionScheduledChange } from "./subscriptions-subscription-scheduled";
import type { SubscriptionUpdateProrationBillingMode } from "./subscriptions-subscription-update";
export type SubscriptionHistoryDetail = SubscriptionHistoryDetailSubscriptionActivated | SubscriptionHistoryDetailSubscriptionAddressUpdated | SubscriptionHistoryDetailSubscriptionBillingCycleUpdated | SubscriptionHistoryDetailSubscriptionBillingDateUpdated | SubscriptionHistoryDetailSubscriptionBillingDetailsUpdated | SubscriptionHistoryDetailSubscriptionBusinessAdded | SubscriptionHistoryDetailSubscriptionBusinessRemoved | SubscriptionHistoryDetailSubscriptionBusinessUpdated | SubscriptionHistoryDetailSubscriptionCanceled | SubscriptionHistoryDetailSubscriptionCollectionModeUpdated | SubscriptionHistoryDetailSubscriptionConsentRequirementGranted | SubscriptionHistoryDetailSubscriptionCreated | SubscriptionHistoryDetailSubscriptionCurrencyUpdated | SubscriptionHistoryDetailSubscriptionCustomDataUpdated | SubscriptionHistoryDetailSubscriptionCustomerUpdated | SubscriptionHistoryDetailSubscriptionDiscountAdded | SubscriptionHistoryDetailSubscriptionDiscountExpired | SubscriptionHistoryDetailSubscriptionDiscountRemoved | SubscriptionHistoryDetailSubscriptionItemAdded | SubscriptionHistoryDetailSubscriptionItemQuantityUpdated | SubscriptionHistoryDetailSubscriptionItemRemoved | SubscriptionHistoryDetailSubscriptionOneOffChargeApplied | SubscriptionHistoryDetailSubscriptionPastDue | SubscriptionHistoryDetailSubscriptionPaused | SubscriptionHistoryDetailSubscriptionPaymentAttempted | SubscriptionHistoryDetailSubscriptionPaymentMethodAdded | SubscriptionHistoryDetailSubscriptionPaymentMethodRemoved | SubscriptionHistoryDetailSubscriptionPaymentMethodUpdated | SubscriptionHistoryDetailSubscriptionRenewed | SubscriptionHistoryDetailSubscriptionResumed | SubscriptionHistoryDetailSubscriptionScheduledChangeAdded | SubscriptionHistoryDetailSubscriptionScheduledChangeRemoved | SubscriptionHistoryDetailSubscriptionScheduledChangeUpdated;
/**
 * Represents a change to an item on the subscription at the time of a history entry.
 */
export interface SubscriptionHistoryDetailItem {
    /**
     * Price on the subscription.
     */
    price: Price;
    /**
     * Quantity of the item on the subscription at the time of the history entry.
     */
    quantity: number;
}
/**
 * Details specific to `subscription_activated` actions.
 */
export interface SubscriptionHistoryDetailSubscriptionActivated {
    /**
     * What happened on the subscription.
     */
    action: "subscription_activated";
    /**
     * Status of the subscription after activation.
     */
    status: StatusSubscription;
    /**
     * RFC 3339 datetime string of when the subscription was first billed. `null` when the subscription has never been billed — for example, an imported subscription recovering from `past_due`.
     */
    firstBilledAt: Timestamp | null;
    /**
     * RFC 3339 datetime string of when the subscription was next scheduled to be billed at the time of activation. `null` when the subscription has no next billing date — for example, a recovered `past_due` subscription that is scheduled to cancel or pause.
     */
    nextBilledAt: Timestamp | null;
    /**
     * Billing period of the subscription at the time of activation.
     */
    currentBillingPeriod: TimePeriod;
    /**
     * Paddle ID of the transaction that activated the subscription, prefixed with `txn_`.
     */
    transactionId: TransactionId;
}
/**
 * Details specific to `subscription_address_updated` actions.
 */
export interface SubscriptionHistoryDetailSubscriptionAddressUpdated {
    /**
     * What happened on the subscription.
     */
    action: "subscription_address_updated";
    /**
     * Updated address against the subscription. This is what the address was changed to.
     */
    address: Address;
}
/**
 * Details specific to `subscription_billing_cycle_updated` actions.
 */
export interface SubscriptionHistoryDetailSubscriptionBillingCycleUpdated {
    /**
     * What happened on the subscription.
     */
    action: "subscription_billing_cycle_updated";
    /**
     * Updated billing cycle of the subscription. This is what the billing cycle was changed to.
     */
    billingCycle: Duration;
    /**
     * Billing period of the subscription after the billing cycle was updated.
     */
    currentBillingPeriod: TimePeriod;
    /**
     * RFC 3339 datetime string of when the subscription was next scheduled to be billed after the billing cycle was updated. `null` if the subscription has no next billing date (for example, paused without a scheduled resume).
     */
    nextBilledAt: Timestamp | null;
}
/**
 * Details specific to `subscription_billing_date_updated` actions.
 */
export interface SubscriptionHistoryDetailSubscriptionBillingDateUpdated {
    /**
     * What happened on the subscription.
     */
    action: "subscription_billing_date_updated";
    /**
     * RFC 3339 datetime string of the updated billing date. `null` when the subscription has no upcoming billing date, for example when a scheduled pause or cancellation means it will not be billed again.
     */
    nextBilledAt: Timestamp | null;
    /**
     * Billing period of the subscription after the billing date was updated.
     */
    currentBillingPeriod: TimePeriod;
    /**
     * Paddle ID of the transaction created as a result of the billing date change, prefixed with `txn_`. `null` if no transaction was created.
     */
    transactionId: TransactionId | null;
    /**
     * How proration was calculated for this billing date change.
     */
    prorationBillingMode: SubscriptionUpdateProrationBillingMode;
}
/**
 * Details specific to `subscription_billing_details_updated` actions.
 */
export interface SubscriptionHistoryDetailSubscriptionBillingDetailsUpdated {
    /**
     * What happened on the subscription.
     */
    action: "subscription_billing_details_updated";
    /**
     * Updated billing details on the subscription. This is what the billing details were changed to.
     */
    billingDetails: BillingDetails;
}
/**
 * Details specific to `subscription_business_added` actions.
 */
export interface SubscriptionHistoryDetailSubscriptionBusinessAdded {
    /**
     * What happened on the subscription.
     */
    action: "subscription_business_added";
    /**
     * New business on the subscription.
     */
    business: Business;
}
/**
 * Details specific to `subscription_business_removed` actions.
 */
export interface SubscriptionHistoryDetailSubscriptionBusinessRemoved {
    /**
     * What happened on the subscription.
     */
    action: "subscription_business_removed";
    /**
     * Business that was removed from the subscription.
     */
    business: Business;
}
/**
 * Details specific to `subscription_business_updated` actions.
 */
export interface SubscriptionHistoryDetailSubscriptionBusinessUpdated {
    /**
     * What happened on the subscription.
     */
    action: "subscription_business_updated";
    /**
     * Updated business on the subscription. This is what the business was changed to.
     */
    business: Business;
}
/**
 * Details specific to `subscription_canceled` actions.
 */
export interface SubscriptionHistoryDetailSubscriptionCanceled {
    /**
     * What happened on the subscription.
     */
    action: "subscription_canceled";
    /**
     * Whether the subscription was canceled immediately, or scheduled to cancel.
     */
    effectiveFrom: SubscriptionHistoryCanceledEffectiveFrom | null;
}
/**
 * Details specific to `subscription_collection_mode_updated` actions.
 */
export interface SubscriptionHistoryDetailSubscriptionCollectionModeUpdated {
    /**
     * What happened on the subscription.
     */
    action: "subscription_collection_mode_updated";
    /**
     * How payment is collected for this subscription. This is what the collection mode was changed to.
     */
    collectionMode: CollectionMode;
}
/**
 * Details specific to `subscription_consent_requirement_granted` actions.
 */
export interface SubscriptionHistoryDetailSubscriptionConsentRequirementGranted {
    /**
     * What happened on the subscription.
     */
    action: "subscription_consent_requirement_granted";
    /**
     * Details about the consent requirement that was granted.
     */
    consentRequirement: SubscriptionConsentRequirement;
}
/**
 * Details specific to `subscription_created` actions.
 */
export interface SubscriptionHistoryDetailSubscriptionCreated {
    /**
     * What happened on the subscription.
     */
    action: "subscription_created";
    /**
     * Status of the subscription when it was created. `null` if created before history recording began and this couldn't be determined.
     */
    status: StatusSubscription | null;
    /**
     * The collection mode of the subscription when it was created.
     */
    collectionMode: CollectionMode | null;
    /**
     * Details for invoicing. Only returned for manually-collected subscriptions (`collection_mode: manual`).
     */
    billingDetails: BillingDetails | null;
    /**
     * Customer for the subscription when it was created.
     */
    customer: Customer | null;
    /**
     * Address for the subscription when it was created.
     */
    address: Address | null;
    /**
     * Business for the subscription when it was created.
     */
    business: Business | null;
    /**
     * Supported three-letter ISO 4217 currency code of the subscription when it was created.
     */
    currencyCode: CurrencyCode | null;
    /**
     * Current billing period of the subscription when it was created.
     */
    currentBillingPeriod: TimePeriod | null;
    /**
     * Billing cycle of the subscription when it was created.
     */
    billingCycle: Duration | null;
    /**
     * Items on the subscription when it was created.
     */
    items: SubscriptionHistoryDetailItem[] | null;
    /**
     * Custom data of the subscription when it was created.
     */
    customData: CustomData | null;
    /**
     * Discount attached to the subscription when it was created.
     */
    discount: SubscriptionHistoryDiscount | null;
    /**
     * Whether the subscription had a payment method when it was created. `null` if this couldn't be determined.
     */
    hasPaymentMethod: boolean | null;
}
/**
 * Details specific to `subscription_currency_updated` actions.
 */
export interface SubscriptionHistoryDetailSubscriptionCurrencyUpdated {
    /**
     * What happened on the subscription.
     */
    action: "subscription_currency_updated";
    /**
     * Updated three-letter ISO 4217 currency code for the currency on this subscription. This is what the currency was changed to.
     */
    currencyCode: CurrencyCode;
}
/**
 * Details specific to `subscription_custom_data_updated` actions.
 */
export interface SubscriptionHistoryDetailSubscriptionCustomDataUpdated {
    /**
     * What happened on the subscription.
     */
    action: "subscription_custom_data_updated";
    /**
     * Updated custom data on the subscription. `null` if custom data was removed. This is what the custom data was changed to.
     */
    customData: CustomData | null;
}
/**
 * Details specific to `subscription_customer_updated` actions.
 */
export interface SubscriptionHistoryDetailSubscriptionCustomerUpdated {
    /**
     * What happened on the subscription.
     */
    action: "subscription_customer_updated";
    /**
     * Updated customer on the subscription. This is what the customer was changed to.
     */
    customer: Customer;
}
/**
 * Details specific to `subscription_discount_added` actions.
 */
export interface SubscriptionHistoryDetailSubscriptionDiscountAdded {
    /**
     * What happened on the subscription.
     */
    action: "subscription_discount_added";
    /**
     * Discount added to the subscription.
     */
    discount: SubscriptionHistoryDiscount;
}
/**
 * Details specific to `subscription_discount_expired` actions. Recorded when a discount is no longer eligible — for example, when the maximum number of billing periods for the discount has been reached.
 */
export interface SubscriptionHistoryDetailSubscriptionDiscountExpired {
    /**
     * What happened on the subscription.
     */
    action: "subscription_discount_expired";
    /**
     * Discount that expired on the subscription. `ends_at` reflects when the discount stopped being effective on the subscription. This is the discount that was removed.
     */
    discount: SubscriptionHistoryDiscount;
}
/**
 * Details specific to `subscription_discount_removed` actions.
 */
export interface SubscriptionHistoryDetailSubscriptionDiscountRemoved {
    /**
     * What happened on the subscription.
     */
    action: "subscription_discount_removed";
    /**
     * Discount removed from the subscription.
     */
    discount: SubscriptionHistoryDiscount;
}
/**
 * Details specific to `subscription_item_added` actions.
 */
export interface SubscriptionHistoryDetailSubscriptionItemAdded {
    /**
     * What happened on the subscription.
     */
    action: "subscription_item_added";
    /**
     * Price of the item that was added to the subscription.
     */
    price: Price;
    /**
     * Quantity of the item on the subscription after being added.
     */
    quantity: number;
    /**
     * Summary of the quantity change. For a new item, `quantity_delta` matches the resulting `quantity` since the previous quantity was zero.
     */
    updateSummary: SubscriptionHistoryItemUpdateSummary;
    /**
     * How Paddle calculated proration for the item added.
     */
    prorationBillingMode: SubscriptionUpdateProrationBillingMode;
    /**
     * How Paddle handled payment failure for the operation.
     */
    onPaymentFailure: SubscriptionOnPaymentFailure;
    /**
     * Paddle ID of the transaction created as a result of the item being added, prefixed with `txn_`. `null` if no transaction was created.
     */
    transactionId: TransactionId | null;
}
/**
 * Details specific to `subscription_item_quantity_updated` actions.
 */
export interface SubscriptionHistoryDetailSubscriptionItemQuantityUpdated {
    /**
     * What happened on the subscription.
     */
    action: "subscription_item_quantity_updated";
    /**
     * Price of the item where the quantity was updated.
     */
    price: Price;
    /**
     * Total quantity of the item on the subscription after the change.
     */
    quantity: number;
    /**
     * Summary of the quantity change. `quantity_delta` is positive when the quantity increased, negative when it decreased.
     */
    updateSummary: SubscriptionHistoryItemUpdateSummary;
    /**
     * How Paddle calculated proration for the quantity change.
     */
    prorationBillingMode: SubscriptionUpdateProrationBillingMode;
    /**
     * How Paddle handled payment failure for the operation.
     */
    onPaymentFailure: SubscriptionOnPaymentFailure;
    /**
     * Paddle ID of the transaction created as a result of the quantity change, prefixed with `txn_`. `null` if no transaction was created.
     */
    transactionId: TransactionId | null;
}
/**
 * Details specific to `subscription_item_removed` actions.
 */
export interface SubscriptionHistoryDetailSubscriptionItemRemoved {
    /**
     * What happened on the subscription.
     */
    action: "subscription_item_removed";
    /**
     * Price of the item that was removed from the subscription.
     */
    price: Price;
    /**
     * Quantity of the item on the subscription after the removal. Always `0` since the item no longer exists on the subscription.
     */
    quantity: number;
    /**
     * Summary of the quantity change. `quantity_delta` is negative, reflecting the amount removed.
     */
    updateSummary: SubscriptionHistoryItemUpdateSummary;
    /**
     * How Paddle calculated proration for the item removal.
     */
    prorationBillingMode: SubscriptionUpdateProrationBillingMode;
    /**
     * How Paddle handled payment failure for the operation.
     */
    onPaymentFailure: SubscriptionOnPaymentFailure;
    /**
     * Paddle ID of the transaction created as a result of the item being removed, prefixed with `txn_`. `null` if no transaction was created.
     */
    transactionId: TransactionId | null;
}
/**
 * Details specific to `subscription_one_off_charge_applied` actions.
 */
export interface SubscriptionHistoryDetailSubscriptionOneOffChargeApplied {
    /**
     * What happened on the subscription.
     */
    action: "subscription_one_off_charge_applied";
    /**
     * When the customer was billed for the one-off charge.
     */
    effectiveFrom: SubscriptionHistoryOneOffChargeAppliedEffectiveFrom;
    /**
     * Items that were charged as part of the one-off charge.
     */
    items: SubscriptionHistoryDetailItem[];
    /**
     * How Paddle handled payment failure for the one-off charge.
     */
    onPaymentFailure: SubscriptionOnPaymentFailure;
    /**
     * Paddle ID of the transaction created for the one-off charge, prefixed with `txn_`. `null` if no transaction was created.
     */
    transactionId: TransactionId | null;
}
/**
 * Details specific to `subscription_past_due` actions.
 */
export interface SubscriptionHistoryDetailSubscriptionPastDue {
    /**
     * What happened on the subscription.
     */
    action: "subscription_past_due";
    /**
     * The status of the subscription after becoming past due.
     */
    status: StatusSubscription;
    /**
     * Paddle ID of the failed transaction, prefixed with `txn_`.
     */
    transactionId: TransactionId;
}
/**
 * Details specific to `subscription_paused` actions.
 */
export interface SubscriptionHistoryDetailSubscriptionPaused {
    /**
     * What happened on the subscription.
     */
    action: "subscription_paused";
    /**
     * Whether the subscription was paused immediately, or scheduled to pause.
     */
    effectiveFrom: SubscriptionHistoryPausedEffectiveFrom;
    /**
     * The status of the subscription after pausing.
     */
    status: StatusSubscription;
}
/**
 * Details specific to `subscription_payment_attempted` actions. Recorded when a payment attempt fails for an operation that attempts a payment, like a subscription update or one-time charge. Successful payment outcomes are captured by the relevant action, like `subscription_item_added`, `subscription_one_off_charge_applied`, or `subscription_activated`.
 */
export interface SubscriptionHistoryDetailSubscriptionPaymentAttempted {
    /**
     * What happened on the subscription.
     */
    action: "subscription_payment_attempted";
    /**
     * Operation that resulted in the failed payment attempt. Use the related transaction ID to get the full details of the attempted change.
     */
    operation: SubscriptionHistoryPaymentAttemptedOperation;
    /**
     * Paddle ID of the failed transaction, prefixed with `txn_`.
     */
    transactionId: TransactionId;
}
/**
 * Details specific to `subscription_payment_method_added` actions.
 */
export interface SubscriptionHistoryDetailSubscriptionPaymentMethodAdded {
    /**
     * What happened on the subscription.
     */
    action: "subscription_payment_method_added";
}
/**
 * Details specific to `subscription_payment_method_removed` actions.
 */
export interface SubscriptionHistoryDetailSubscriptionPaymentMethodRemoved {
    /**
     * What happened on the subscription.
     */
    action: "subscription_payment_method_removed";
}
/**
 * Details specific to `subscription_payment_method_updated` actions.
 */
export interface SubscriptionHistoryDetailSubscriptionPaymentMethodUpdated {
    /**
     * What happened on the subscription.
     */
    action: "subscription_payment_method_updated";
}
/**
 * Details specific to `subscription_renewed` actions.
 */
export interface SubscriptionHistoryDetailSubscriptionRenewed {
    /**
     * What happened on the subscription.
     */
    action: "subscription_renewed";
    /**
     * RFC 3339 datetime string of when the subscription was next scheduled to be billed after this renewal.
     */
    nextBilledAt: Timestamp;
    /**
     * Billing period of the subscription after renewal.
     */
    currentBillingPeriod: TimePeriod;
    /**
     * Paddle ID of the transaction created for this renewal, prefixed with `txn_`.
     */
    transactionId: TransactionId;
}
/**
 * Details specific to `subscription_resumed` actions.
 */
export interface SubscriptionHistoryDetailSubscriptionResumed {
    /**
     * What happened on the subscription.
     */
    action: "subscription_resumed";
    /**
     * The status of the subscription after resuming.
     */
    status: StatusSubscription;
    /**
     * How the subscription was resumed. Indicates whether a new billing period was started or the existing one continued.
     */
    onResume: SubscriptionOnResume;
}
/**
 * Details specific to `subscription_scheduled_change_added` actions.
 */
export interface SubscriptionHistoryDetailSubscriptionScheduledChangeAdded {
    /**
     * What happened on the subscription.
     */
    action: "subscription_scheduled_change_added";
    /**
     * Details of the scheduled change that was added to the subscription.
     */
    scheduledChange: SubscriptionScheduledChange;
}
/**
 * Details specific to `subscription_scheduled_change_removed` actions.
 */
export interface SubscriptionHistoryDetailSubscriptionScheduledChangeRemoved {
    /**
     * What happened on the subscription.
     */
    action: "subscription_scheduled_change_removed";
    /**
     * Details of the scheduled change that was removed from the subscription.
     */
    scheduledChange: SubscriptionScheduledChange;
}
/**
 * Details specific to `subscription_scheduled_change_updated` actions.
 */
export interface SubscriptionHistoryDetailSubscriptionScheduledChangeUpdated {
    /**
     * What happened on the subscription.
     */
    action: "subscription_scheduled_change_updated";
    /**
     * Details of the updated scheduled change on the subscription. This is what the scheduled change was changed to.
     */
    scheduledChange: SubscriptionScheduledChange;
}

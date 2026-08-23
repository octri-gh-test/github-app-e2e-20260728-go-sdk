import type { TimePeriod, Timestamp } from "./shared";

import type { TransactionId } from "./shared-transaction.part001";

import type { StatusSubscription } from "./subscriptions";

import type { SubscriptionOnResume } from "./subscriptions-subscription-on";

import type { SubscriptionScheduledChange } from "./subscriptions-subscription-scheduled";

/**
 * Details specific to `subscription_renewed` actions.
 */
export interface SubscriptionHistoryDetailSubscriptionRenewed {
  /**
   * What happened on the subscription.
   */
  action: "subscription_renewed" | (string & {});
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
  action: "subscription_resumed" | (string & {});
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
  action: "subscription_scheduled_change_added" | (string & {});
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
  action: "subscription_scheduled_change_removed" | (string & {});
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
  action: "subscription_scheduled_change_updated" | (string & {});
  /**
   * Details of the updated scheduled change on the subscription. This is what the scheduled change was changed to.
   */
  scheduledChange: SubscriptionScheduledChange;
}

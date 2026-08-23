import type { SubscriptionId, Timestamp } from "./shared";

import type { ActionSource } from "./subscriptions";

import type { Actor } from "./subscriptions-actor";

import type { SubscriptionHistoryDetail } from "./subscriptions-subscription-history-detail.part001";

import type { SubscriptionHistoryReason } from "./subscriptions-subscription-history-reason";

/**
 * Represents a subscription history entry.
 */
export interface SubscriptionHistory {
  /**
   * Unique Paddle ID for this subscription history entry, prefixed with `subhis_`.
   */
  id: SubscriptionHistoryId;
  /**
   * Unique Paddle ID for this subscription history group, prefixed with `subhisgrp_`. History entries that occurred as part of the same request share the same group ID.
   */
  groupId: SubscriptionHistoryGroupId;
  /**
   * Paddle ID of the subscription that this history entry relates to, prefixed with `sub_`.
   */
  subscriptionId: SubscriptionId;
  /**
   * RFC 3339 datetime string of when the entry happened.
   */
  occurredAt: Timestamp;
  /**
   * Where the entry originated from.
   */
  source: ActionSource;
  /**
   * Details about the actor that performed the action that created this entry.
   */
  actor: Actor;
  /**
   * Why the entry was created. Only applicable to certain actions; `null` otherwise.
   */
  reason: SubscriptionHistoryReason | null;
  /**
   * Details specific to the action. The fields returned depend on the value of `action`.
   */
  detail: SubscriptionHistoryDetail;
}

export type SubscriptionHistoryActionQuery =
  | "subscription_activated"
  | "subscription_address_updated"
  | "subscription_billing_cycle_updated"
  | "subscription_billing_date_updated"
  | "subscription_billing_details_updated"
  | "subscription_business_added"
  | "subscription_business_removed"
  | "subscription_business_updated"
  | "subscription_canceled"
  | "subscription_collection_mode_updated"
  | "subscription_consent_requirement_granted"
  | "subscription_created"
  | "subscription_currency_updated"
  | "subscription_custom_data_updated"
  | "subscription_customer_updated"
  | "subscription_discount_added"
  | "subscription_discount_expired"
  | "subscription_discount_removed"
  | "subscription_item_added"
  | "subscription_item_quantity_updated"
  | "subscription_item_removed"
  | "subscription_one_off_charge_applied"
  | "subscription_past_due"
  | "subscription_paused"
  | "subscription_payment_attempted"
  | "subscription_payment_method_added"
  | "subscription_payment_method_removed"
  | "subscription_payment_method_updated"
  | "subscription_renewed"
  | "subscription_resumed"
  | "subscription_scheduled_change_added"
  | "subscription_scheduled_change_removed"
  | "subscription_scheduled_change_updated"
  | (string & {});

export type SubscriptionHistoryActorTypeQuery =
  | "customer"
  | "user"
  | "api_key"
  | "paddle_staff"
  | "publisher"
  | "system"
  | (string & {});

export type SubscriptionHistoryCanceledEffectiveFrom =
  | "immediately"
  | "next_billing_period"
  | (string & {});

export type SubscriptionHistoryGroupId = string;

export type SubscriptionHistoryId = string;

/**
 * Summary of a quantitative change to an item on a subscription, including the direction and magnitude of the change.
 */
export interface SubscriptionHistoryItemUpdateSummary {
  /**
   * Signed change in quantity. Positive when the quantity increased (or an item was added), negative when the quantity decreased (or an item was removed).
   */
  quantityDelta: number;
}

export type SubscriptionHistoryOneOffChargeAppliedEffectiveFrom =
  | "immediately"
  | "next_billing_period"
  | (string & {});

export type SubscriptionHistoryPausedEffectiveFrom =
  | "immediately"
  | "next_billing_period"
  | (string & {});

export type SubscriptionHistoryPaymentAttemptedOperation =
  | "subscription_update"
  | "subscription_one_off_charge"
  | "subscription_activate"
  | (string & {});

export type SubscriptionHistorySourceQuery =
  | "system"
  | "api"
  | "dashboard"
  | "customer_portal"
  | "support_bot"
  | "retain"
  | "checkout"
  | "external_provider"
  | "paddle_classic"
  | "unknown"
  | (string & {});

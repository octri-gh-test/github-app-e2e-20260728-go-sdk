import type { Timestamp } from "./shared";

import type { EmptyObject } from "./subscriptions";

import type { EffectiveFromImmediately } from "./subscriptions-effective";

import type { SubscriptionOnResume } from "./subscriptions-subscription-on";

export type SubscriptionResume =
  | SubscriptionResumeOnDate
  | SubscriptionResumeImmediately
  | null
  | EmptyObject;

/**
 * Typed representation of the `SubscriptionResumeImmediately` API schema.
 */
export interface SubscriptionResumeImmediately {
  /**
   * When this subscription change should take effect from. You can pass `immediately` to resume immediately.
   *
   * Valid where subscriptions have the status of `paused`.
   *
   * Defaults to `immediately` if omitted.
   */
  effectiveFrom: EffectiveFromImmediately | null;
  /**
   * Optional API value serialized in the `on_resume` wire field.
   */
  onResume?: SubscriptionOnResume;
}

/**
 * Typed representation of the `SubscriptionResumeOnDate` API schema.
 */
export interface SubscriptionResumeOnDate {
  /**
   * When this scheduled change should take effect from. RFC 3339 datetime string of when the subscription should resume.
   *
   * Valid where subscriptions are `active` with a scheduled change to pause, or where they have the status of `paused`.
   */
  effectiveFrom: Timestamp;
  /**
   * Optional API value serialized in the `on_resume` wire field.
   */
  onResume?: SubscriptionOnResume;
}

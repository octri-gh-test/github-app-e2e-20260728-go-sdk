import type { Timestamp } from "./shared";
import type { EmptyObject } from "./subscriptions";
import type { EffectiveFromImmediately } from "./subscriptions-effective";
import type { SubscriptionOnResume } from "./subscriptions-subscription-on";
export type SubscriptionResume = SubscriptionResumeOnDate | SubscriptionResumeImmediately | null | EmptyObject;
/**
 * Resume immediately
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
    onResume?: SubscriptionOnResume;
}
/**
 * Resume on a specific date
 */
export interface SubscriptionResumeOnDate {
    /**
     * When this scheduled change should take effect from. RFC 3339 datetime string of when the subscription should resume.
     *
     * Valid where subscriptions are `active` with a scheduled change to pause, or where they have the status of `paused`.
     */
    effectiveFrom: Timestamp;
    onResume?: SubscriptionOnResume;
}

import type { Timestamp } from "./shared";
/**
 * Change that's scheduled to be applied to a subscription. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes. `null` if no scheduled changes.
 */
export interface SubscriptionScheduledChange {
    /**
     * Kind of change that's scheduled to be applied to this subscription.
     */
    action: SubscriptionScheduledChangeAction;
    /**
     * RFC 3339 datetime string of when this scheduled change takes effect.
     */
    effectiveAt: Timestamp;
    /**
     * RFC 3339 datetime string of when a paused subscription should resume. Only used for `pause` scheduled changes.
     */
    resumeAt: Timestamp | null;
}
export type SubscriptionScheduledChangeAction = "cancel" | "pause" | "resume";

import type { Timestamp } from "./shared";
import type { DiscountId } from "./shared-discount";
/**
 * Details of the discount applied to this subscription.
 */
export interface SubscriptionDiscount {
    /**
     * Unique Paddle ID for this discount, prefixed with `dsc_`.
     */
    id: DiscountId;
    /**
     * RFC 3339 datetime string of when this discount was first applied. `null` for canceled subscriptions where a discount was redeemed but never applied to a transaction.
     */
    startsAt: Timestamp | null;
    /**
     * RFC 3339 datetime string of when this discount no longer applies. Where a discount has `maximum_recurring_intervals`, this is the date of the last billing period where this discount applies. `null` where a discount recurs forever.
     */
    endsAt: Timestamp | null;
    /**
     * Whether this discount applies for multiple billing periods.
     */
    type: SubscriptionDiscountType;
}
export type SubscriptionDiscountType = "recurring" | "one-off";

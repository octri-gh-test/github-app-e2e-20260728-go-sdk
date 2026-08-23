import type { Timestamp } from "./shared";
import type { Discount } from "./shared-discount";
/**
 * Details of a discount on a subscription at the time of a history entry.
 */
export interface SubscriptionHistoryDiscount {
    /**
     * Discount on the subscription.
     */
    discount: Discount;
    /**
     * The type of discount.
     */
    type: SubscriptionHistoryDiscountType;
    /**
     * RFC 3339 datetime string of when the discount is effective from on the subscription.
     */
    startsAt: Timestamp;
    /**
     * RFC 3339 datetime string of when the discount stops being effective on the subscription. `null` if the discount does not have an end date.
     */
    endsAt: Timestamp | null;
}
export type SubscriptionHistoryDiscountType = "recurring" | "one-off";

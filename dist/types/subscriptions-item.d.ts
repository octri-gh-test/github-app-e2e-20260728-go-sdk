import type { CreatedAt, TimePeriod, Timestamp, UpdatedAt } from "./shared";
import type { Price } from "./shared-price";
import type { Product } from "./shared-product";
/**
 * Represents a subscription item.
 */
export interface ItemSubscription {
    /**
     * Status of this subscription item. Set automatically by Paddle.
     */
    status: ItemSubscriptionStatus;
    /**
     * Quantity of this item on the subscription.
     */
    quantity: number;
    /**
     * Whether this is a recurring item. `false` if one-time.
     */
    recurring: boolean;
    /**
     * RFC 3339 datetime string of when this item was added to this subscription.
     */
    createdAt: CreatedAt;
    /**
     * RFC 3339 datetime string of when this item was last updated on this subscription.
     */
    updatedAt: UpdatedAt;
    /**
     * RFC 3339 datetime string of when this item was last billed.
     */
    previouslyBilledAt: Timestamp | null;
    /**
     * RFC 3339 datetime string of when this item is next scheduled to be billed.
     */
    nextBilledAt: Timestamp | null;
    /**
     * Trial dates for this item.
     */
    trialDates: TimePeriod | null;
    /**
     * Related price entity for this item. This reflects the price entity at the time it was added to the subscription.
     */
    price: Price;
    /**
     * Related product entity for this item. This reflects the product entity at the time it was added to the subscription.
     */
    product: Product;
}
export type ItemSubscriptionStatus = "active" | "inactive" | "trialing";

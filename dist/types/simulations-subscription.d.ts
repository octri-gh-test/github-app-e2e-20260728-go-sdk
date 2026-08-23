import type { PriceId } from "./shared-price";
/**
 * Subscription item create with price id
 */
export interface SubscriptionItemCreateWithPriceId {
    /**
     * Quantity to bill for.
     */
    quantity: number;
    /**
     * Paddle ID of an an existing catalog price to bill for.
     */
    priceId: PriceId;
}
/**
 * Subscription item create with price id
 */
export interface SubscriptionItemWithPriceId {
    /**
     * Quantity to bill for.
     */
    quantity: number;
    /**
     * Paddle ID of an an existing catalog price to bill for.
     */
    priceId: PriceId;
}

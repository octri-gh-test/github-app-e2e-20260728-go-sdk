import type { PriceId } from "./shared-price";

/**
 * Typed representation of the `SubscriptionItemCreateWithPriceId` API schema.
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
 * Typed representation of the `SubscriptionItemWithPriceId` API schema.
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

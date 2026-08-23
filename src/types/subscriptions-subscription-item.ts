import type { PriceId } from "./shared-price";

import type {
  TransactionPriceCreateWithProduct,
  TransactionPriceCreateWithProductId,
} from "./shared-transaction.part001";

/**
 * Typed representation of the `SubscriptionItemCreateWithPrice` API schema.
 */
export interface SubscriptionItemCreateWithPrice {
  /**
   * Quantity to bill for.
   */
  quantity: number;
  /**
   * Price object for a non-catalog item to bill for. Include a `product_id` to relate this non-catalog price to an existing catalog price.
   */
  price: TransactionPriceCreateWithProductId;
}

/**
 * Typed representation of the `SubscriptionItemCreateWithPriceAndProduct` API schema.
 */
export interface SubscriptionItemCreateWithPriceAndProduct {
  /**
   * Quantity to bill for.
   */
  quantity: number;
  /**
   * Price object for a non-catalog item to charge for. Include a `product` object to create a non-catalog product for this non-catalog price.
   */
  price: TransactionPriceCreateWithProduct;
}

/**
 * Add a catalog item to a subscription. In this case, the product and price that you're billing for exist in your product catalog in Paddle.
 */
export interface SubscriptionItemCreateWithPriceIdModel {
  /**
   * Quantity to bill for.
   */
  quantity: number;
  /**
   * Paddle ID of an an existing catalog price to bill for.
   */
  priceId: PriceId;
}

import type { CustomData, UnitPriceOverride } from "./shared";

import type { Money } from "./shared-money";

import type { PriceQuantity } from "./shared-price";

import type { ProductId } from "./shared-product";

import type { TaxMode } from "./shared-tax";

import type { TransactionSubscriptionProductCreate } from "./shared-transaction.part001";

import type { EffectiveFrom } from "./subscriptions-effective";

import type { SubscriptionItemCreateWithPriceIdModel } from "./subscriptions-subscription-item";

import type { SubscriptionOnPaymentFailure } from "./subscriptions-subscription-on";

/**
 * Represents a one-time charge for a subscription.
 */
export interface SubscriptionCharge {
  /**
   * When one-time charges should be billed.
   */
  effectiveFrom: EffectiveFrom;
  /**
   * List of one-time charges to bill for. Only prices where the `billing_cycle` is `null` may be added.
   *
   * You can charge for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can charge for non-catalog items by passing a price object.
   *
   * Non-catalog items can be for existing products, or you can pass a product object as part of your price to charge for a non-catalog product.
   */
  items: SubscriptionChargeItems[];
  /**
   * Optional API value serialized in the `on_payment_failure` wire field.
   */
  onPaymentFailure?: SubscriptionOnPaymentFailure;
}

/**
 * Add a non-catalog price for a non-catalog product in your catalog to a subscription. In this case, the product and price that you're billing for are specific to this transaction.
 */
export interface SubscriptionChargeCreateWithPriceAndProductModel {
  /**
   * Quantity to bill for.
   */
  quantity: number;
  /**
   * Price object for a non-catalog item to charge for. Include a `product` object to create a non-catalog product for this non-catalog price.
   */
  price: SubscriptionChargeCreateWithPriceAndProductPrice;
}

/**
 * Price object for a non-catalog item to charge for. Include a `product` object to create a non-catalog product for this non-catalog price.
 */
export interface SubscriptionChargeCreateWithPriceAndProductPrice {
  /**
   * Internal description for this price, not shown to customers. Typically notes for your team.
   */
  description: string;
  /**
   * Name of this price, shown to customers at checkout and on invoices. Typically describes how often the related product bills.
   */
  name?: string | null;
  /**
   * Optional API value serialized in the `tax_mode` wire field.
   */
  taxMode?: TaxMode;
  /**
   * Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.
   */
  unitPrice: Money;
  /**
   * List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.
   */
  unitPriceOverrides?: UnitPriceOverride[];
  /**
   * Limits on how many times the related product can be purchased at this price. Useful for discount campaigns. If omitted, defaults to 1-100.
   */
  quantity?: PriceQuantity;
  /**
   * Your own structured key-value data.
   */
  customData?: CustomData | null;
  /**
   * Product object for a non-catalog item to charge for.
   */
  product: TransactionSubscriptionProductCreate;
}

/**
 * Typed representation of the `SubscriptionChargeCreateWithPriceInternalPriceModel` API schema.
 */
export interface SubscriptionChargeCreateWithPriceInternalPriceModel {
  /**
   * Paddle ID for the product that this price is for, prefixed with `pro_`.
   */
  productId: ProductId;
  /**
   * Internal description for this price, not shown to customers. Typically notes for your team.
   */
  description: string;
  /**
   * Name of this price, shown to customers at checkout and on invoices. Typically describes how often the related product bills.
   */
  name?: string | null;
  /**
   * Optional API value serialized in the `tax_mode` wire field.
   */
  taxMode?: TaxMode;
  /**
   * Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.
   */
  unitPrice: Money;
  /**
   * List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.
   */
  unitPriceOverrides?: UnitPriceOverride[];
  /**
   * Limits on how many times the related product can be purchased at this price. Useful for discount campaigns. If omitted, defaults to 1-100.
   */
  quantity?: PriceQuantity;
  /**
   * Your own structured key-value data.
   */
  customData?: CustomData | null;
}

/**
 * Add a non-catalog price for an existing product in your catalog to a subscription. In this case, the product you're billing for is a catalog product, but you charge a specific price for it.
 */
export interface SubscriptionChargeCreateWithPriceModel {
  /**
   * Quantity to bill for.
   */
  quantity: number;
  /**
   * Price object for a non-catalog item to bill for. Include a `product_id` to relate this non-catalog price to an existing catalog price.
   */
  price: SubscriptionChargeCreateWithPriceInternalPriceModel;
}

export type SubscriptionChargeItems =
  | SubscriptionItemCreateWithPriceIdModel
  | SubscriptionChargeCreateWithPriceModel
  | SubscriptionChargeCreateWithPriceAndProductModel;

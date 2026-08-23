import type { Totals } from "./shared";

import type { AddressId, AddressPreview } from "./shared-address";

import type { BusinessId } from "./shared-business";

import type { CurrencyCode } from "./shared-currency";

import type { CustomerId } from "./shared-customer";

import type { Discount, DiscountId } from "./shared-discount";

import type { PaymentMethodType } from "./shared-payment";

import type { Price, PriceId } from "./shared-price";

import type { Product } from "./shared-product";

/**
 * Calculated totals for a price preview, including discounts, tax, and currency conversion.
 */
export interface TransactionPricingPreviewDetails {
  /**
   * Required array value serialized in the `line_items` wire field.
   */
  lineItems: TransactionPricingPreviewLineItem[];
}

/**
 * Typed representation of the `TransactionPricingPreviewItem` API schema.
 */
export interface TransactionPricingPreviewItem {
  /**
   * Paddle ID for the price to add to this transaction, prefixed with `pri_`.
   */
  priceId?: PriceId;
  /**
   * Quantity of the item to preview.
   */
  quantity: number;
}

/**
 * Information about line items for this preview. Includes totals calculated by Paddle. Considered the source of truth for line item totals.
 */
export interface TransactionPricingPreviewLineItem {
  /**
   * Related price entity for this preview line item.
   */
  price: Price;
  /**
   * Quantity of this preview line item.
   */
  quantity: number;
  /**
   * Rate used to calculate tax for this preview line item.
   */
  taxRate: string;
  /**
   * Breakdown of the charge for one unit in the lowest denomination of a currency (e.g. cents for USD).
   */
  unitTotals: Totals;
  /**
   * Breakdown of the charge for one unit in the format of a given currency.
   */
  formattedUnitTotals: Totals;
  /**
   * Breakdown of a charge in the lowest denomination of a currency (e.g. cents for USD).
   */
  totals: Totals;
  /**
   * The financial breakdown of a charge in the format of a given currency.
   */
  formattedTotals: Totals;
  /**
   * Related product entity for this preview line item price.
   */
  product: Product;
  /**
   * Required array value serialized in the `discounts` wire field.
   */
  discounts: TransactionPricingPreviewLineItemDiscount[];
}

/**
 * Array of discounts applied to this preview line item. Empty if no discounts applied.
 */
export interface TransactionPricingPreviewLineItemDiscount {
  /**
   * Related discount entity for this preview line item.
   */
  discount: Discount;
  /**
   * Total amount discounted as a result of this discount.
   */
  total: string;
  /**
   * Total amount discounted as a result of this discount in the format of a given currency. '
   */
  formattedTotal: string;
}

/**
 * Typed representation of the `TransactionPricingPreviewRequest` API schema.
 */
export interface TransactionPricingPreviewRequest {
  /**
   * Paddle ID of the customer that this preview is for, prefixed with `ctm_`.
   */
  customerId?: CustomerId | null;
  /**
   * Paddle ID of the address that this preview is for, prefixed with `add_`. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.
   */
  addressId?: AddressId | null;
  /**
   * Paddle ID of the business that this preview is for, prefixed with `biz_`.
   */
  businessId?: BusinessId | null;
  /**
   * Supported three-letter ISO 4217 currency code.
   */
  currencyCode?: CurrencyCode | null;
  /**
   * Paddle ID of the discount applied to this preview, prefixed with `dsc_`.
   */
  discountId?: DiscountId | null;
  /**
   * Address for this preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.
   */
  address?: AddressPreview | null;
  /**
   * IP address for this transaction preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.
   */
  customerIpAddress?: string | null;
  /**
   * List of items to preview price calculations for.
   */
  items: TransactionPricingPreviewItem[];
}

/**
 * Typed representation of the `TransactionPricingPreviewResponse` API schema.
 */
export interface TransactionPricingPreviewResponse {
  /**
   * Paddle ID of the customer that this preview is for, prefixed with `ctm_`.
   */
  customerId: CustomerId | null;
  /**
   * Paddle ID of the address that this preview is for, prefixed with `add_`. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.
   */
  addressId: AddressId | null;
  /**
   * Paddle ID of the business that this preview is for, prefixed with `biz_`.
   */
  businessId: BusinessId | null;
  /**
   * Supported three-letter ISO 4217 currency code.
   */
  currencyCode: CurrencyCode | null;
  /**
   * Paddle ID of the discount applied to this preview, prefixed with `dsc_`.
   */
  discountId: DiscountId | null;
  /**
   * Address for this preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.
   */
  address: AddressPreview | null;
  /**
   * IP address for this transaction preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.
   */
  customerIpAddress: string | null;
  /**
   * Required API value serialized in the `details` wire field.
   */
  details: TransactionPricingPreviewDetails;
  /**
   * Required array value serialized in the `available_payment_methods` wire field.
   */
  availablePaymentMethods: PaymentMethodType[];
}

import type {
  CollectionMode,
  CreatedAt,
  CustomData,
  Name,
  SubscriptionId,
  TimePeriod,
  Timestamp,
  UpdatedAt,
} from "./shared";

import type { AddressId, AddressPreview } from "./shared-address";

import type { BillingDetailsUpdate } from "./shared-billing";

import type { BusinessId } from "./shared-business";

import type { CurrencyCode } from "./shared-currency";

import type { CustomerId } from "./shared-customer";

import type { DiscountId } from "./shared-discount";

import type { PaymentMethodType } from "./shared-payment";

import type { PriceId } from "./shared-price";

import type {
  TransactionDetails,
  TransactionId,
  TransactionItemProration,
  TransactionOrigin,
  TransactionPaymentAttempt,
  TransactionPreviewDetails,
  TransactionPriceCreateWithProduct,
  TransactionPriceCreateWithProductId,
  TransactionStatus,
} from "./shared-transaction.part001";

import type {
  AddressPreviewCreate,
  DiscountCustom,
  PricePreview,
  TransactionCheckoutCreate,
  TransactionItemUpdate,
} from "./transactions.part001";

/**
 * Represents a transaction entity when previewing transactions.
 */
export interface TransactionPreview {
  /**
   * Paddle ID of the customer that this transaction preview is for, prefixed with `ctm_`.
   */
  customerId: CustomerId | null;
  /**
   * Paddle ID of the address that this transaction preview is for, prefixed with `add_`. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.
   */
  addressId: AddressId | null;
  /**
   * Paddle ID of the business that this transaction preview is for, prefixed with `biz_`.
   */
  businessId: BusinessId | null;
  /**
   * Supported three-letter ISO 4217 currency code.
   */
  currencyCode: CurrencyCode;
  /**
   * Paddle ID of the discount applied to this transaction preview, prefixed with `dsc_`.
   */
  discountId: DiscountId | null;
  /**
   * IP address for this transaction preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.
   */
  customerIpAddress: string | null;
  /**
   * Address for this transaction preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.
   */
  address: AddressPreview | null;
  /**
   * Whether trials should be ignored for transaction preview calculations.
   *
   * By default, recurring items with trials are considered to have a zero charge when previewing. Set to `true` to disable this.
   */
  ignoreTrials: boolean;
  /**
   * List of items to preview transaction calculations for.
   */
  items: TransactionPreviewItem[];
  /**
   * Required API value serialized in the `details` wire field.
   */
  details: TransactionPreviewDetails;
  /**
   * List of available payment methods for Paddle Checkout given the price and location information passed.
   */
  availablePaymentMethods: PaymentMethodType[];
}

export type TransactionPreviewCreate =
  | TransactionPreviewCreateWithoutAddress
  | TransactionPreviewCreateAddress
  | TransactionPreviewCreateIpAddress
  | TransactionPreviewCreatePaddleIds;

/**
 * Paddle uses the country and ZIP code (where supplied) to calculate totals.
 */
export interface TransactionPreviewCreateAddress {
  /**
   * Paddle ID of the customer that this transaction preview is for, prefixed with `ctm_`.
   */
  customerId?: CustomerId | null;
  /**
   * Supported three-letter ISO 4217 currency code.
   */
  currencyCode?: CurrencyCode | null;
  /**
   * Paddle ID of the discount to apply to this transaction preview, prefixed with `dsc_`.
   */
  discountId?: DiscountId | null;
  /**
   * Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.
   */
  discount?: DiscountCustom | null;
  /**
   * Whether trials should be ignored for transaction preview calculations.
   *
   * By default, recurring items with trials are considered to have a zero charge when previewing. Set to `true` to disable this.
   */
  ignoreTrials?: boolean;
  /**
   * List of items to preview charging for. You can preview charging for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can preview charging for non-catalog items by passing a price object.
   *
   * Non-catalog items can be for existing products, or you can pass a product object as part of your price to preview charging for a non-catalog product.
   */
  items: TransactionPreviewCreateItems[];
  /**
   * Address for this transaction preview.
   */
  address: AddressPreviewCreate;
}

/**
 * Paddle fetches location using the IP address to calculate totals.
 */
export interface TransactionPreviewCreateIpAddress {
  /**
   * Paddle ID of the customer that this transaction preview is for, prefixed with `ctm_`.
   */
  customerId?: CustomerId | null;
  /**
   * Supported three-letter ISO 4217 currency code.
   */
  currencyCode?: CurrencyCode | null;
  /**
   * Paddle ID of the discount to apply to this transaction preview, prefixed with `dsc_`.
   */
  discountId?: DiscountId | null;
  /**
   * Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.
   */
  discount?: DiscountCustom | null;
  /**
   * Whether trials should be ignored for transaction preview calculations.
   *
   * By default, recurring items with trials are considered to have a zero charge when previewing. Set to `true` to disable this.
   */
  ignoreTrials?: boolean;
  /**
   * List of items to preview charging for. You can preview charging for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can preview charging for non-catalog items by passing a price object.
   *
   * Non-catalog items can be for existing products, or you can pass a product object as part of your price to preview charging for a non-catalog product.
   */
  items: TransactionPreviewCreateItems[];
  /**
   * IP address for this transaction preview.
   */
  customerIpAddress: string;
}

export type TransactionPreviewCreateItems =
  | TransactionPreviewItemWithPriceIdRequest
  | TransactionPreviewItemWithPriceRequest
  | TransactionPreviewItemWithPriceAndProductRequest;

/**
 * Paddle uses existing customer data to calculate totals. Typically used for logged-in customers.
 */
export interface TransactionPreviewCreatePaddleIds {
  /**
   * Supported three-letter ISO 4217 currency code.
   */
  currencyCode?: CurrencyCode | null;
  /**
   * Paddle ID of the discount to apply to this transaction preview, prefixed with `dsc_`.
   */
  discountId?: DiscountId | null;
  /**
   * Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.
   */
  discount?: DiscountCustom | null;
  /**
   * Whether trials should be ignored for transaction preview calculations.
   *
   * By default, recurring items with trials are considered to have a zero charge when previewing. Set to `true` to disable this.
   */
  ignoreTrials?: boolean;
  /**
   * List of items to preview charging for. You can preview charging for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can preview charging for non-catalog items by passing a price object.
   *
   * Non-catalog items can be for existing products, or you can pass a product object as part of your price to preview charging for a non-catalog product.
   */
  items: TransactionPreviewCreateItems[];
  /**
   * Paddle ID of the customer that this transaction preview is for, prefixed with `ctm_`.
   */
  customerId: CustomerId;
  /**
   * Paddle ID of the address that this transaction preview is for, prefixed with `add_`. Requires `customer_id`.
   */
  addressId: AddressId;
  /**
   * Paddle ID of the business that this transaction preview is for, prefixed with `biz_`.
   */
  businessId?: BusinessId | null;
}

/**
 * Preview a transaction without using any address information.
 */
export interface TransactionPreviewCreateWithoutAddress {
  /**
   * Paddle ID of the customer that this transaction preview is for, prefixed with `ctm_`.
   */
  customerId?: CustomerId | null;
  /**
   * Supported three-letter ISO 4217 currency code.
   */
  currencyCode?: CurrencyCode | null;
  /**
   * Paddle ID of the discount to apply to this transaction preview, prefixed with `dsc_`.
   */
  discountId?: DiscountId | null;
  /**
   * Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.
   */
  discount?: DiscountCustom | null;
  /**
   * Whether trials should be ignored for transaction preview calculations.
   *
   * By default, recurring items with trials are considered to have a zero charge when previewing. Set to `true` to disable this.
   */
  ignoreTrials?: boolean;
  /**
   * List of items to preview charging for. You can preview charging for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can preview charging for non-catalog items by passing a price object.
   *
   * Non-catalog items can be for existing products, or you can pass a product object as part of your price to preview charging for a non-catalog product.
   */
  items: TransactionPreviewCreateItems[];
}

/**
 * Typed representation of the `TransactionPreviewItem` API schema.
 */
export interface TransactionPreviewItem {
  /**
   * Quantity of this item on the transaction.
   */
  quantity: number;
  /**
   * Whether this item should be included in totals for this transaction preview. Typically used to exclude one-time charges from calculations.
   */
  includeInTotals: boolean;
  /**
   * How proration was calculated for this item. `null` for transaction previews.
   */
  proration: TransactionItemProration | null;
  /**
   * Required API value serialized in the `price` wire field.
   */
  price: PricePreview;
}

/**
 * Add a non-catalog price for a non-catalog product in your catalog to a transaction. In this case, the product and price that you're billing for are specific to this transaction.
 */
export interface TransactionPreviewItemWithPriceAndProductRequest {
  /**
   * Quantity of this item on the transaction.
   */
  quantity: number;
  /**
   * Whether this item should be included in totals for this transaction preview. Typically used to exclude one-time charges from calculations.
   */
  includeInTotals?: boolean;
  /**
   * How proration was calculated for this item. `null` for transaction previews.
   */
  proration?: TransactionItemProration | null;
  /**
   * Price object for a non-catalog item to preview charging for. Include a `product` object to create a non-catalog product for this non-catalog price.
   */
  price: TransactionPriceCreateWithProduct;
}

/**
 * Add a catalog item to a transaction. In this case, the product and price that you're billing for exist in your product catalog in Paddle.
 */
export interface TransactionPreviewItemWithPriceIdRequest {
  /**
   * Quantity of this item on the transaction.
   */
  quantity: number;
  /**
   * Whether this item should be included in totals for this transaction preview. Typically used to exclude one-time charges from calculations.
   */
  includeInTotals?: boolean;
  /**
   * How proration was calculated for this item. `null` for transaction previews.
   */
  proration?: TransactionItemProration | null;
  /**
   * Paddle ID of an existing catalog price to preview charging for, prefixed with `pri_`.
   */
  priceId: PriceId;
}

/**
 * Add a non-catalog price for an existing product in your catalog to a transaction. In this case, the product you're billing for is a catalog product, but you charge a specific price for it.
 */
export interface TransactionPreviewItemWithPriceRequest {
  /**
   * Quantity of this item on the transaction.
   */
  quantity: number;
  /**
   * Whether this item should be included in totals for this transaction preview. Typically used to exclude one-time charges from calculations.
   */
  includeInTotals?: boolean;
  /**
   * How proration was calculated for this item. `null` for transaction previews.
   */
  proration?: TransactionItemProration | null;
  /**
   * Price object for a non-catalog item to preview charging for. Include a `product_id` to relate this non-catalog price to an existing catalog price.
   */
  price: TransactionPriceCreateWithProductId;
}

/**
 * Represents a customer information revision for a transaction.
 */
export interface TransactionRevise {
  /**
   * Revised customer information for this transaction.
   */
  customer?: TransactionReviseCustomer;
  /**
   * Revised business information for this transaction.
   */
  business?: TransactionReviseBusiness;
  /**
   * Revised address information for this transaction.
   */
  address?: TransactionReviseAddress;
}

/**
 * Revised address information for this transaction.
 */
export interface TransactionReviseAddress {
  /**
   * Revised first line of the address for this transaction.
   */
  firstLine?: string;
  /**
   * Revised second line of the address for this transaction.
   */
  secondLine?: string | null;
  /**
   * Revised city of the address for this transaction.
   */
  city?: string;
  /**
   * Revised state, county, or region of the address for this transaction.
   */
  region?: string;
}

/**
 * Revised business information for this transaction.
 */
export interface TransactionReviseBusiness {
  /**
   * Revised name of the business for this transaction.
   */
  name?: Name;
  /**
   * Revised tax or VAT number for this transaction. You can't remove a valid tax or VAT number, only replace it with another valid one. Paddle automatically creates an adjustment to refund any tax where applicable.
   */
  taxIdentifier?: string;
}

/**
 * Revised customer information for this transaction.
 */
export interface TransactionReviseCustomer {
  /**
   * Revised name of the customer for this transaction.
   */
  name?: Name;
}

export type TransactionStatusCreate =
  | "draft"
  | "ready"
  | "billed"
  | "paid"
  | "completed"
  | "canceled"
  | "past_due"
  | (string & {});

export type TransactionStatusQuery =
  | "draft"
  | "ready"
  | "billed"
  | "paid"
  | "completed"
  | "canceled"
  | "past_due"
  | (string & {});

/**
 * Represents a transaction entity when updating transactions.
 */
export interface UpdateTransaction {
  /**
   * Optional API value serialized in the `id` wire field.
   */
  id?: TransactionId;
  /**
   * Status of this transaction. You may set a transaction to `billed` or `canceled`. Billed transactions cannot be changed.
   *
   * For manually-collected transactions, marking as `billed` is essentially issuing an invoice.
   */
  status?: TransactionStatus;
  /**
   * Paddle ID of the customer that this transaction is for, prefixed with `ctm_`.
   */
  customerId?: CustomerId | null;
  /**
   * Paddle ID of the address that this transaction is for, prefixed with `add_`.
   */
  addressId?: AddressId | null;
  /**
   * Paddle ID of the business that this transaction is for, prefixed with `biz_`.
   */
  businessId?: BusinessId | null;
  /**
   * Your own structured key-value data.
   */
  customData?: CustomData | null;
  /**
   * Supported three-letter ISO 4217 currency code. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.
   */
  currencyCode?: CurrencyCode | null;
  /**
   * Optional API value serialized in the `origin` wire field.
   */
  origin?: TransactionOrigin;
  /**
   * Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.
   */
  subscriptionId?: SubscriptionId | null;
  /**
   * Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.
   */
  invoiceId?: string | null;
  /**
   * Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.
   */
  invoiceNumber?: string | null;
  /**
   * How payment is collected for this transaction. `automatic` for checkout, `manual` for invoices.
   */
  collectionMode?: CollectionMode;
  /**
   * Paddle ID of the discount to apply to this transaction, prefixed with `dsc_`.
   */
  discountId?: DiscountId | null;
  /**
   * Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.
   */
  discount?: DiscountCustom | null;
  /**
   * Details for invoicing. Required if `collection_mode` is `manual`.
   */
  billingDetails?: BillingDetailsUpdate | null;
  /**
   * Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.
   */
  billingPeriod?: TimePeriod | null;
  /**
   * List of items on this transaction.
   *
   * When making a request, each object must contain either a `price_id` or a `price` object, and a `quantity`.
   *
   * Include a `price_id` to charge for an existing catalog item, or a `price` object to charge for a non-catalog item.
   */
  items?: TransactionItemUpdate[];
  /**
   * Optional API value serialized in the `details` wire field.
   */
  details?: TransactionDetails;
  /**
   * List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.
   */
  payments?: TransactionPaymentAttempt[];
  /**
   * Paddle Checkout details for this transaction. You may pass a URL when creating or updating an automatically-collected transaction, or when creating or updating a manually-collected transaction where `billing_details.enable_checkout` is `true`.
   */
  checkout?: TransactionCheckoutCreate | null;
  /**
   * Optional API value serialized in the `created_at` wire field.
   */
  createdAt?: CreatedAt;
  /**
   * Optional API value serialized in the `updated_at` wire field.
   */
  updatedAt?: UpdatedAt;
  /**
   * RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.
   */
  billedAt?: Timestamp | null;
}

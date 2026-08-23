import type { CollectionMode, CreatedAt, CustomData, DocumentNumber, ImportMeta, Meta, Name, SubscriptionId, TimePeriod, Timestamp, UnitPriceOverride, UpdatedAt } from "./shared";
import type { Address, AddressId, AddressPreview } from "./shared-address";
import type { Adjustment } from "./shared-adjustment";
import type { BillingDetails, BillingDetailsUpdate } from "./shared-billing";
import type { Business, BusinessId } from "./shared-business";
import type { CatalogType } from "./shared-catalog";
import type { CountryCode } from "./shared-country";
import type { CurrencyCode } from "./shared-currency";
import type { Customer, CustomerId } from "./shared-customer";
import type { Discount, DiscountId, DiscountType } from "./shared-discount";
import type { Duration } from "./shared-duration";
import type { Money } from "./shared-money";
import type { PaymentMethodType } from "./shared-payment";
import type { PriceId, PriceName, PriceQuantity } from "./shared-price";
import type { ProductId } from "./shared-product";
import type { Status } from "./shared-status";
import type { TaxMode } from "./shared-tax";
import type { TransactionAdjustmentsTotalsInclude, TransactionCheckout, TransactionDetails, TransactionId, TransactionItem, TransactionItemProration, TransactionOrigin, TransactionPaymentAttempt, TransactionPreviewDetails, TransactionPriceCreateWithProduct, TransactionPriceCreateWithProductId, TransactionStatus } from "./shared-transaction";
/**
 * Represents an address entity when previewing addresses.
 */
export interface AddressPreviewCreate {
    /**
     * ZIP or postal code of this address. Include for more accurate tax calculations.
     */
    postalCode?: string | null;
    /**
     * Supported two-letter ISO 3166-1 alpha-2 country code for this address.
     */
    countryCode: CountryCode;
}
/**
 * Details for invoicing. Required if `collection_mode` is `manual`.
 */
export interface BillingDetailsCreate {
    /**
     * Whether the related transaction may be paid using Paddle Checkout. If omitted when creating a transaction, defaults to `false`.
     */
    enableCheckout?: boolean;
    /**
     * Customer purchase order number. Appears on invoice documents.
     */
    purchaseOrderNumber?: string;
    /**
     * Notes or other information to include on this invoice. Appears on invoice documents.
     */
    additionalInformation?: string | null;
    /**
     * How long a customer has to pay this invoice once issued.
     */
    paymentTerms: Duration;
}
/**
 * Represents a discount entity for a custom, non-catalog discount.
 */
export interface DiscountCustom {
    /**
     * Short description for this discount for your reference. Not shown to customers.
     */
    description: string;
    /**
     * Type of discount. Determines how this discount impacts the checkout or transaction total.
     */
    type: DiscountType;
    /**
     * Amount to discount by. For `percentage` discounts, must be an amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts, amount in the lowest denomination for a currency.
     */
    amount: string;
    /**
     * Whether this discount applies for multiple subscription billing periods (`true`) or not (`false`). If omitted, defaults to `false`.
     */
    recur?: boolean;
    /**
     * Number of subscription billing periods that this discount recurs for. Requires `recur`. `null` if this discount recurs forever.
     *
     * Subscription renewals, midcycle changes, and one-time charges billed to a subscription aren't considered a redemption. `times_used` is not incremented in these cases.
     */
    maximumRecurringIntervals?: number | null;
    /**
     * Your own structured key-value data.
     */
    customData?: CustomData | null;
    /**
     * Product or price IDs that this discount is for. When including a product ID, all prices for that product can be discounted. `null` if this discount applies to all products and prices.
     */
    restrictTo?: string[] | null;
}
/**
 * Transaction invoice PDF
 */
export interface GetInvoicePdf {
    /**
     * URL of the requested resource.
     */
    url: string;
}
export interface GetInvoicePdfResponse {
    /**
     * Information about this response.
     */
    meta: Meta;
    /**
     * Transaction invoice PDF
     */
    data: GetInvoicePdf;
}
/**
 * Represents a price preview entity.
 */
export interface PricePreview {
    /**
     * Unique Paddle ID for this price, prefixed with `pri_`.
     * The value is null for custom prices being previewed.
     */
    id: PriceId | null;
    /**
     * Paddle ID for the product that this price is for, prefixed with `pro_`.
     * The value is null for custom products being previewed.
     */
    productId: ProductId | null;
    /**
     * Internal description for this price, not shown to customers. Typically notes for your team.
     */
    description: string;
    type: CatalogType;
    name: PriceName | null;
    /**
     * How often this price should be charged. `null` if price is non-recurring (one-time).
     */
    billingCycle: Duration | null;
    /**
     * Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.
     */
    trialPeriod: Duration | null;
    taxMode: TaxMode;
    /**
     * Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.
     */
    unitPrice: Money;
    /**
     * List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.
     */
    unitPriceOverrides: UnitPriceOverride[];
    /**
     * Limits on how many times the related product can be purchased at this price. Useful for discount campaigns.
     */
    quantity: PriceQuantity;
    status: Status;
    /**
     * Your own structured key-value data.
     */
    customData: CustomData | null;
    /**
     * Import information for this entity. `null` if this entity is not imported.
     */
    importMeta: ImportMeta | null;
    createdAt: CreatedAt;
    updatedAt: UpdatedAt;
}
/**
 * Represents a transaction entity.
 */
export interface Transaction {
    id: TransactionId;
    /**
     * Status of this transaction. You may set a transaction to `billed` or `canceled`, other statuses are set automatically by Paddle. Automatically-collected transactions may return `completed` if payment is captured successfully, or `past_due` if payment failed.
     */
    status: TransactionStatus;
    /**
     * Paddle ID of the customer that this transaction is for, prefixed with `ctm_`.
     */
    customerId: CustomerId | null;
    /**
     * Paddle ID of the address that this transaction is for, prefixed with `add_`.
     */
    addressId: AddressId | null;
    /**
     * Paddle ID of the business that this transaction is for, prefixed with `biz_`.
     */
    businessId: BusinessId | null;
    /**
     * Your own structured key-value data.
     */
    customData: CustomData | null;
    /**
     * Supported three-letter ISO 4217 currency code. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.
     */
    currencyCode: CurrencyCode;
    /**
     * Describes how this transaction was created.
     */
    origin: TransactionOrigin;
    /**
     * Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.
     */
    subscriptionId: SubscriptionId | null;
    /**
     * Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.
     */
    invoiceId: string | null;
    /**
     * Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.
     */
    invoiceNumber: DocumentNumber | null;
    /**
     * How payment is collected for this transaction. `automatic` for checkout, `manual` for invoices.
     */
    collectionMode: CollectionMode;
    /**
     * Paddle ID of the discount applied to this transaction, prefixed with `dsc_`.
     */
    discountId: DiscountId | null;
    /**
     * Details for invoicing. Required if `collection_mode` is `manual`.
     */
    billingDetails: BillingDetails | null;
    /**
     * Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.
     */
    billingPeriod: TimePeriod | null;
    /**
     * List of items on this transaction. For calculated totals, use `details.line_items`.
     */
    items: TransactionItem[];
    details: TransactionDetails;
    /**
     * List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.
     */
    payments: TransactionPaymentAttempt[];
    checkout: TransactionCheckout | null;
    createdAt: CreatedAt;
    updatedAt: UpdatedAt;
    /**
     * RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.
     */
    billedAt: Timestamp | null;
    /**
     * RFC 3339 datetime string of when a transaction was revised. Revisions describe an update to customer information for a billed or completed transaction. `null` if not revised. Set automatically by Paddle.
     */
    revisedAt: Timestamp | null;
}
/**
 * Paddle Checkout details for this transaction. You may pass a URL when creating or updating an automatically-collected transaction, or when creating or updating a manually-collected transaction where `billing_details.enable_checkout` is `true`.
 */
export interface TransactionCheckoutCreate {
    /**
     * Checkout URL to use for the payment link for this transaction. Pass the URL for an approved domain, or `null` to set to your default payment URL.
     *
     * Paddle returns a unique payment link composed of the URL passed or your default payment URL + `?_ptxn=` and the Paddle ID for this transaction.
     */
    url?: string | null;
}
/**
 * Represents a transaction entity when creating transactions.
 */
export interface TransactionCreate {
    id?: TransactionId;
    /**
     * Status of this transaction. You may set a transaction to `billed` when creating,
     * or omit to let Paddle set the status. Transactions are created as `ready` if they have
     * an `address_id`, `customer_id`, and `items`, otherwise they are created as `draft`.
     *
     * Marking as `billed` when creating is typically used when working with manually-collected
     * transactions as part of an invoicing workflow. Billed transactions cannot be updated, only canceled.
     */
    status?: TransactionStatusCreate;
    /**
     * Paddle ID of the customer that this transaction is for, prefixed with `ctm_`. If omitted, transaction status is `draft`.
     */
    customerId?: CustomerId | null;
    /**
     * Paddle ID of the address that this transaction is for, prefixed with `add_`. Requires `customer_id`. If omitted, transaction status is `draft`.
     */
    addressId?: AddressId | null;
    /**
     * Paddle ID of the business that this transaction is for, prefixed with `biz_`. Requires `customer_id`.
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
     * How payment is collected for this transaction. `automatic` for checkout, `manual` for invoices. If omitted, defaults to `automatic`.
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
    billingDetails?: BillingDetailsCreate | null;
    /**
     * Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.
     */
    billingPeriod?: TimePeriod | null;
    /**
     * List of items to charge for. You can charge for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can charge for non-catalog items by passing a price object.
     *
     * Non-catalog items can be for existing products, or you can pass a product object as part of your price to charge for a non-catalog product.
     */
    items: TransactionItemCreate[];
    details?: TransactionDetails;
    /**
     * List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.
     */
    payments?: TransactionPaymentAttempt[];
    /**
     * Paddle Checkout details for this transaction. You may pass a URL when creating or updating an automatically-collected transaction, or when creating or updating a manually-collected transaction where `billing_details.enable_checkout` is `true`.
     */
    checkout?: TransactionCheckoutCreate | null;
    createdAt?: CreatedAt;
    updatedAt?: UpdatedAt;
    /**
     * RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.
     */
    billedAt?: Timestamp | null;
}
export type TransactionIncludeQuery = "address" | "adjustments" | "adjustments_totals" | "available_payment_methods" | "business" | "customer" | "discount";
/**
 * Represents a transaction entity with included entities.
 */
export interface TransactionIncludes {
    id: TransactionId;
    /**
     * Status of this transaction. You may set a transaction to `billed` or `canceled`, other statuses are set automatically by Paddle. Automatically-collected transactions may return `completed` if payment is captured successfully, or `past_due` if payment failed.
     */
    status: TransactionStatus;
    /**
     * Paddle ID of the customer that this transaction is for, prefixed with `ctm_`.
     */
    customerId: CustomerId | null;
    /**
     * Paddle ID of the address that this transaction is for, prefixed with `add_`.
     */
    addressId: AddressId | null;
    /**
     * Paddle ID of the business that this transaction is for, prefixed with `biz_`.
     */
    businessId: BusinessId | null;
    /**
     * Your own structured key-value data.
     */
    customData: CustomData | null;
    /**
     * Supported three-letter ISO 4217 currency code. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.
     */
    currencyCode: CurrencyCode;
    /**
     * Describes how this transaction was created.
     */
    origin: TransactionOrigin;
    /**
     * Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.
     */
    subscriptionId: SubscriptionId | null;
    /**
     * Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.
     */
    invoiceId: string | null;
    /**
     * Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.
     */
    invoiceNumber: DocumentNumber | null;
    /**
     * How payment is collected for this transaction. `automatic` for checkout, `manual` for invoices.
     */
    collectionMode: CollectionMode;
    /**
     * Paddle ID of the discount applied to this transaction, prefixed with `dsc_`.
     */
    discountId: DiscountId | null;
    /**
     * Details for invoicing. Required if `collection_mode` is `manual`.
     */
    billingDetails: BillingDetails | null;
    /**
     * Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.
     */
    billingPeriod: TimePeriod | null;
    /**
     * List of items on this transaction. For calculated totals, use `details.line_items`.
     */
    items: TransactionItem[];
    details: TransactionDetails;
    /**
     * List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.
     */
    payments: TransactionPaymentAttempt[];
    checkout: TransactionCheckout | null;
    createdAt: CreatedAt;
    updatedAt: UpdatedAt;
    /**
     * RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.
     */
    billedAt: Timestamp | null;
    /**
     * RFC 3339 datetime string of when a transaction was revised. Revisions describe an update to customer information for a billed or completed transaction. `null` if not revised. Set automatically by Paddle.
     */
    revisedAt: Timestamp | null;
    /**
     * Address for this transaction. Reflects the entity at the time it was added to the transaction, or its revision if `revised_at` is not `null`. Returned when the `include` parameter is used with the `address` value and the transaction has an `address_id`.
     */
    address?: Address;
    /**
     * List of adjustments for this transaction. Returned when the `include` parameter is used with the `adjustment` value and the transaction has adjustments.
     */
    adjustments?: Adjustment[];
    /**
     * Object containing totals for all adjustments on a transaction. Returned when the `include` parameter is used with the `adjustments_totals` value.
     */
    adjustmentsTotals?: TransactionAdjustmentsTotalsInclude;
    /**
     * Business for this transaction. Reflects the entity at the time it was added to the transaction, or its revision if `revised_at` is not `null`. Returned when the `include` parameter is used with the `business` value and the transaction has a `business_id`.
     */
    business?: Business;
    /**
     * Customer for this transaction. Reflects the entity at the time it was added to the transaction, or its revision if `revised_at` is not `null`. Returned when the `include` parameter is used with the `customer` value and the transaction has a `customer_id`.
     */
    customer?: Customer;
    /**
     * Discount for this transaction. Reflects the entity at the time it was added to the transaction. Returned when the `include` parameter is used with the `discount` value and the transaction has a `discount_id`.
     */
    discount?: Discount;
    /**
     * List of available payment methods for this transaction. Returned when the `include` parameter is used with the `available_payment_methods` value.
     */
    availablePaymentMethods?: PaymentMethodType[];
}
export type TransactionItemCreate = TransactionItemCreateWithPriceId | TransactionItemCreateWithPrice | TransactionItemCreateWithPriceAndProduct;
/**
 * Add a non-catalog price for an existing product in your catalog to a transaction. In this case, the product you're billing for is a catalog product, but you charge a specific price for it.
 */
export interface TransactionItemCreateWithPrice {
    /**
     * Quantity of this item on the transaction.
     */
    quantity: number;
    /**
     * How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.
     */
    proration?: TransactionItemProration | null;
    /**
     * Price object for a non-catalog item to charge for. Include a `product_id` to relate this non-catalog price to an existing catalog price.
     */
    price: TransactionPriceCreateWithProductId;
}
/**
 * Add a non-catalog price for a non-catalog product in your catalog to a transaction. In this case, the product and price that you're billing for are specific to this transaction.
 */
export interface TransactionItemCreateWithPriceAndProduct {
    /**
     * Quantity of this item on the transaction.
     */
    quantity: number;
    /**
     * How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.
     */
    proration?: TransactionItemProration | null;
    /**
     * Price object for a non-catalog item to charge for. Include a `product` object to create a non-catalog product for this non-catalog price.
     */
    price: TransactionPriceCreateWithProduct;
}
/**
 * Add a catalog item to a transaction. In this case, the product and price that you're billing for exist in your product catalog in Paddle.
 */
export interface TransactionItemCreateWithPriceId {
    /**
     * Quantity of this item on the transaction.
     */
    quantity: number;
    /**
     * How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.
     */
    proration?: TransactionItemProration | null;
    /**
     * Paddle ID of an existing catalog price to add to this transaction, prefixed with `pri_`.
     */
    priceId: PriceId;
}
export type TransactionItemUpdate = TransactionItemCreateWithPriceId | TransactionItemCreateWithPrice | TransactionItemCreateWithPriceAndProduct;
export type TransactionOriginQuery = "api" | "subscription_charge" | "subscription_payment_method_change" | "subscription_recurring" | "subscription_update" | "subscription_import" | "web";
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
    details: TransactionPreviewDetails;
    /**
     * List of available payment methods for Paddle Checkout given the price and location information passed.
     */
    availablePaymentMethods: PaymentMethodType[];
}
export type TransactionPreviewCreate = TransactionPreviewCreateWithoutAddress | TransactionPreviewCreateAddress | TransactionPreviewCreateIpAddress | TransactionPreviewCreatePaddleIds;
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
export type TransactionPreviewCreateItems = TransactionPreviewItemWithPriceIdRequest | TransactionPreviewItemWithPriceRequest | TransactionPreviewItemWithPriceAndProductRequest;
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
 * Transaction item (preview)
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
export type TransactionStatusCreate = "draft" | "ready" | "billed" | "paid" | "completed" | "canceled" | "past_due";
export type TransactionStatusQuery = "draft" | "ready" | "billed" | "paid" | "completed" | "canceled" | "past_due";
/**
 * Represents a transaction entity when updating transactions.
 */
export interface UpdateTransaction {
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
    details?: TransactionDetails;
    /**
     * List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.
     */
    payments?: TransactionPaymentAttempt[];
    /**
     * Paddle Checkout details for this transaction. You may pass a URL when creating or updating an automatically-collected transaction, or when creating or updating a manually-collected transaction where `billing_details.enable_checkout` is `true`.
     */
    checkout?: TransactionCheckoutCreate | null;
    createdAt?: CreatedAt;
    updatedAt?: UpdatedAt;
    /**
     * RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.
     */
    billedAt?: Timestamp | null;
}

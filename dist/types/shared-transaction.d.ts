import type { CreatedAt, CustomData, EmptyString, ImageUrl, MethodDetails, PublicTransactionOrigin, TimePeriod, Timestamp, Totals, UnitPriceOverride } from "./shared";
import type { CurrencyCode, CurrencyCodeChargeback, CurrencyCodePayout, CurrencyExchangeRate } from "./shared-currency";
import type { Duration } from "./shared-duration";
import type { ErrorCode } from "./shared-error";
import type { Money } from "./shared-money";
import type { PaymentAttemptStatus, PaymentMethodId } from "./shared-payment";
import type { Price, PriceId, PriceQuantity } from "./shared-price";
import type { Product, ProductId, ProductPreview } from "./shared-product";
import type { TaxCategory, TaxMode } from "./shared-tax";
/**
 * Breakdown of all the adjustments made against a transaction in the transaction currency.
 */
export interface TransactionAdjustmentsTotalsInclude {
    /**
     * Total before tax.
     */
    subtotal: string;
    /**
     * Total tax on the subtotal.
     */
    tax: string;
    /**
     * Total after tax.
     */
    total: string;
    /**
     * Total fee taken by Paddle.
     */
    fee: string;
    /**
     * Total gateway fee retained by Paddle.
     */
    retainedFee: string;
    /**
     * Total earnings. This is the subtotal minus the Paddle fee.
     * For tax adjustments, this value is negative, which means a positive effect in the transaction earnings.
     * This is because the fee is originally calculated from the transaction total, so if a tax adjustment is made,
     * then the fee portion of it is returned.
     * As a result, the earnings from all the adjustments performed could be either negative, positive or zero.
     */
    earnings: string;
    /**
     * Breakdown of the total adjustments by adjustment action.
     */
    breakdown: TransactionAdjustmentsTotalsIncludeBreakdown;
    /**
     * Three-letter ISO 4217 currency code used for adjustments for this transaction.
     */
    currencyCode: CurrencyCode;
}
/**
 * Breakdown of the total adjustments by adjustment action.
 */
export interface TransactionAdjustmentsTotalsIncludeBreakdown {
    /**
     * Total amount of credit adjustments.
     */
    credit: string;
    /**
     * Total amount of refund adjustments.
     */
    refund: string;
    /**
     * Total amount of chargeback adjustments.
     */
    chargeback: string;
}
/**
 * Paddle Checkout details for this transaction. Returned for automatically-collected transactions and where `billing_details.enable_checkout` is `true` for manually-collected transactions; `null` otherwise.
 */
export interface TransactionCheckout {
    /**
     * Paddle Checkout URL for this transaction, composed of the URL passed in the request or your default payment URL + `?_ptxn=` and the Paddle ID for this transaction.
     */
    url: string | null;
}
/**
 * Calculated totals for a transaction, including proration, discounts, tax, and currency conversion. Considered the source of truth for totals on a transaction.
 */
export interface TransactionDetails {
    /**
     * List of tax rates applied for this transaction.
     */
    taxRatesUsed: TransactionDetailsTaxRatesUsedItem[];
    /**
     * Breakdown of the total for a transaction. These numbers can be negative when dealing with subscription updates that result in credit.
     */
    totals: TransactionTotals;
    /**
     * Breakdown of the totals for a transaction after adjustments.
     */
    adjustedTotals: TransactionTotalsAdjusted;
    /**
     * Breakdown of the payout total for a transaction. `null` until the transaction is `completed`. Returned in your payout currency.
     */
    payoutTotals: TransactionPayoutTotals | null;
    /**
     * Breakdown of the payout total for a transaction after adjustments. `null` until the transaction is `completed`.
     */
    adjustedPayoutTotals: TransactionPayoutTotalsAdjusted | null;
    /**
     * Information about line items for this transaction. Different from transaction `items` as they include totals calculated by Paddle. Considered the source of truth for line item totals.
     */
    lineItems: TransactionDetailsLineItem[];
}
export interface TransactionDetailsLineItem {
    /**
     * Paddle ID for the price related to this transaction line item, prefixed with `pri_`.
     */
    priceId: PriceId;
    /**
     * Quantity of this transaction line item.
     */
    quantity: number;
    /**
     * How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.
     */
    proration: TransactionItemProration | null;
    /**
     * Rate used to calculate tax for this transaction line item.
     */
    taxRate: string;
    /**
     * Breakdown of the charge for one unit in the lowest denomination of a currency (e.g. cents for USD).
     */
    unitTotals: Totals;
    totals: Totals;
    /**
     * Related product entity for this transaction line item price. Reflects the entity at the time it was added to the transaction.
     */
    product: Product;
    id: TransactionItemId;
}
export interface TransactionDetailsTaxRatesUsedItem {
    /**
     * Rate used to calculate tax for this transaction.
     */
    taxRate: string;
    /**
     * Calculated totals for the tax applied to this transaction.
     */
    totals: Totals;
}
export type TransactionId = string;
/**
 * TransactionItem
 */
export interface TransactionItem {
    price: Price;
    /**
     * Quantity of this item on the transaction.
     */
    quantity: number;
    /**
     * How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.
     */
    proration: TransactionItemProration | null;
}
export type TransactionItemId = string;
/**
 * How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.
 */
export interface TransactionItemProration {
    /**
     * Rate used to calculate proration.
     */
    rate: string;
    /**
     * Billing period that proration is based on.
     */
    billingPeriod: TimePeriod;
}
export type TransactionOrigin = PublicTransactionOrigin;
/**
 * Transaction payment attempt
 */
export interface TransactionPaymentAttempt {
    /**
     * UUID for this payment attempt.
     */
    paymentAttemptId: string;
    /**
     * UUID for the stored payment method used for this payment attempt. Deprecated - use `payment_method_id` instead.
     */
    storedPaymentMethodId: string;
    /**
     * Paddle ID of the payment method used for this payment attempt, prefixed with `paymtd_`.
     */
    paymentMethodId: PaymentMethodId | null;
    /**
     * Amount for collection in the lowest denomination of a currency (e.g. cents for USD).
     */
    amount: string;
    /**
     * Status of this payment attempt.
     */
    status: PaymentAttemptStatus;
    /**
     * Reason why a payment attempt failed. Returns `null` if payment captured successfully.
     */
    errorCode: ErrorCode | null;
    /**
     * Information about the payment method used for a payment attempt.
     */
    methodDetails: MethodDetails;
    /**
     * RFC 3339 datetime string of when this entity was created. Set automatically by Paddle.
     */
    createdAt: CreatedAt;
    /**
     * RFC 3339 datetime string of when this payment was captured. `null` if `status` is not `captured`.
     */
    capturedAt: Timestamp | null;
}
export type TransactionPaymentMethodType = "alipay" | "apple_pay" | "bancontact" | "blik" | "card" | "google_pay" | "ideal" | "kakao_pay" | "korea_local" | "south_korea_local_card" | "mb_way" | "naver_pay" | "offline" | "payco" | "paypal" | "pix" | "samsung_pay" | "unknown" | "upi" | "wechat_pay" | "wire_transfer";
/**
 * Breakdown of the payout total for a transaction. `null` until the transaction is `completed`. Returned in your payout currency.
 */
export interface TransactionPayoutTotals {
    /**
     * Total before tax and fees.
     */
    subtotal: string;
    /**
     * Total discount as a result of any discounts applied.
     * Except for percentage discounts, Paddle applies tax to discounts based on the line item `price.tax_mode`. If `price.tax_mode` for a line item is `internal`, Paddle removes tax from the discount applied.
     */
    discount: string;
    /**
     * Total tax on the subtotal.
     */
    tax: string;
    /**
     * Total after tax.
     */
    total: string;
    /**
     * Total credit applied to this transaction. This includes credits applied using a customer's credit balance and adjustments to a `billed` transaction.
     */
    credit: string;
    /**
     * Additional credit generated from negative `details.line_items`. This credit is added to the customer balance.
     */
    creditToBalance: string;
    /**
     * Total due on a transaction after credits and any payments.
     */
    balance: string;
    /**
     * Total due on a transaction after credits but before any payments.
     */
    grandTotal: string;
    /**
     * Net tax amount included in `grand_total`. Equals the full `tax` amount unless credits are applied, in which case this value is proportionally reduced.
     */
    grandTotalTax: string;
    /**
     * Total fee taken by Paddle for this payout.
     */
    fee: string;
    /**
     * Total earnings for this payout. This is the subtotal minus the Paddle fee.
     */
    earnings: string;
    /**
     * Three-letter ISO 4217 currency code used for the payout for this transaction. If your primary currency has changed, this reflects the primary currency at the time the transaction was billed.
     */
    currencyCode: CurrencyCodePayout;
    exchangeRate: CurrencyExchangeRate;
    /**
     * Paddle fee rate that was applied to this transaction.
     */
    feeRate: string;
}
/**
 * Breakdown of the payout total for a transaction after adjustments. `null` until the transaction is `completed`.
 */
export interface TransactionPayoutTotalsAdjusted {
    /**
     * Total before tax and fees.
     */
    subtotal: string;
    /**
     * Total tax on the subtotal.
     */
    tax: string;
    /**
     * Total after tax.
     */
    total: string;
    /**
     * Total fee taken by Paddle for this payout.
     */
    fee: string;
    /**
     * Paddle fees retained for this adjustment.
     */
    retainedFee: string;
    /**
     * Details of any chargeback fees incurred for this transaction.
     */
    chargebackFee: TransactionPayoutTotalsAdjustedChargebackFee;
    /**
     * Total earnings for this payout. This is the subtotal minus the Paddle fee, excluding chargeback fees.
     */
    earnings: string;
    /**
     * Three-letter ISO 4217 currency code used for the payout for this transaction. If your primary currency has changed, this reflects the primary currency at the time the transaction was billed.
     */
    currencyCode: CurrencyCodePayout;
    /**
     * Currency exchange rate, including margin if applicable. `1.0` if the transaction currency matches your payout currency.
     */
    exchangeRate: CurrencyExchangeRate;
}
/**
 * Details of any chargeback fees incurred for this transaction.
 */
export interface TransactionPayoutTotalsAdjustedChargebackFee {
    /**
     * Chargeback fee converted into the payout currency.
     */
    amount: string;
    /**
     * Chargeback fee before conversion to the payout currency. `null` when the chargeback fee is the same as the payout currency.
     */
    original: TransactionPayoutTotalsAdjustedChargebackFeeOriginal | null;
}
/**
 * Chargeback fee before conversion to the payout currency. `null` when the chargeback fee is the same as the payout currency.
 */
export interface TransactionPayoutTotalsAdjustedChargebackFeeOriginal {
    /**
     * Fee amount for this chargeback in the original currency.
     */
    amount: string;
    /**
     * Three-letter ISO 4217 currency code for the original chargeback fee.
     */
    currencyCode: CurrencyCodeChargeback;
}
/**
 * PayPal payment attempt metadata
 */
export interface TransactionPaypal {
    /**
     * Email address associated with the PayPal account.
     */
    email: string;
    /**
     * PayPal billing agreement identifier. Only populated for subscription payments where a billing agreement was created between the customer and PayPal. `null` for one-off PayPal payments.
     */
    reference: string | null;
}
/**
 * Calculated totals for a transaction preview, including discounts, tax, and currency conversion. Considered the source of truth for totals on a transaction preview.
 */
export interface TransactionPreviewDetails {
    /**
     * List of tax rates applied to this transaction preview.
     */
    taxRatesUsed: TransactionPreviewDetailsTaxRatesUsedItem[];
    /**
     * Breakdown of the total for a transaction preview. `fee` and `earnings` always return `null` for transaction previews.
     */
    totals: TransactionTotals;
    /**
     * Information about line items for this transaction preview. Different from transaction preview `items` as they include totals calculated by Paddle. Considered the source of truth for line item totals.
     */
    lineItems: TransactionPreviewLineItem[];
}
export interface TransactionPreviewDetailsTaxRatesUsedItem {
    /**
     * Rate used to calculate tax for this transaction preview.
     */
    taxRate: string;
    /**
     * Calculated totals for the tax applied to this transaction preview.
     */
    totals: Totals;
}
/**
 * Information about line items for this transaction preview. Different from transaction preview `items` as they include totals calculated by Paddle. Considered the source of truth for line item totals.
 */
export interface TransactionPreviewLineItem {
    /**
     * Paddle ID for the price related to this transaction line item, prefixed with `pri_`.
     * The value is null for custom prices being previewed.
     */
    priceId: PriceId | null;
    /**
     * Quantity of this transaction line item.
     */
    quantity: number;
    /**
     * Rate used to calculate tax for this transaction line item.
     */
    taxRate: string;
    /**
     * Breakdown of the charge for one unit in the lowest denomination of a currency (e.g. cents for USD).
     */
    unitTotals: Totals;
    totals: Totals;
    /**
     * Related product entity for this transaction line item price.
     */
    product: ProductPreview;
    /**
     * How proration was calculated for this item.
     */
    proration: TransactionItemProration | null;
}
/**
 * TransactionPriceCreateWithProduct
 */
export interface TransactionPriceCreateWithProduct {
    /**
     * Internal description for this price, not shown to customers. Typically notes for your team.
     */
    description: string;
    /**
     * Name of this price, shown to customers at checkout and on invoices. Typically describes how often the related product bills.
     */
    name?: string | null;
    /**
     * How often this price should be charged. `null` if price is non-recurring (one-time).
     */
    billingCycle?: Duration | null;
    /**
     * Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.
     */
    trialPeriod?: Duration | null;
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
 * TransactionPriceCreateWithProductID
 */
export interface TransactionPriceCreateWithProductId {
    /**
     * Internal description for this price, not shown to customers. Typically notes for your team.
     */
    description: string;
    /**
     * Name of this price, shown to customers at checkout and on invoices. Typically describes how often the related product bills.
     */
    name?: string | null;
    /**
     * How often this price should be charged. `null` if price is non-recurring (one-time).
     */
    billingCycle?: Duration | null;
    /**
     * Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.
     */
    trialPeriod?: Duration | null;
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
     * Paddle ID for the product that this price is for, prefixed with `pro_`.
     */
    productId: ProductId;
}
export type TransactionStatus = "draft" | "ready" | "billed" | "paid" | "completed" | "canceled" | "past_due";
/**
 * TransactionSubscriptionProductCreate
 */
export interface TransactionSubscriptionProductCreate {
    /**
     * Name of this product.
     */
    name: string;
    /**
     * Short description for this product.
     */
    description?: string | null;
    /**
     * Tax category for this product. Used for charging the correct rate of tax. Selected tax category must be enabled on your Paddle account.
     */
    taxCategory: TaxCategory;
    /**
     * Image for this product. Included in the checkout and on some customer documents.
     */
    imageUrl?: ImageUrl | null | EmptyString;
    /**
     * Your own structured key-value data.
     */
    customData?: CustomData | null;
}
/**
 * Breakdown of the total for a transaction. These numbers can be negative when dealing with subscription updates that result in credit.
 */
export interface TransactionTotals {
    /**
     * Subtotal before discount, tax, and deductions. If an item, unit price multiplied by quantity.
     */
    subtotal: string;
    /**
     * Total discount as a result of any discounts applied.
     *
     * Except for percentage discounts, Paddle applies tax to discounts based on the line item `price.tax_mode`. If `price.tax_mode` for a line item is `internal`, Paddle removes tax from the discount applied.
     */
    discount: string;
    /**
     * Total tax on the subtotal.
     */
    tax: string;
    /**
     * Total after discount and tax.
     */
    total: string;
    /**
     * Total credit applied to this transaction. This includes credits applied using a customer's credit balance and adjustments to a `billed` transaction.
     */
    credit: string;
    /**
     * Additional credit generated from negative `details.line_items`. This credit is added to the customer balance.
     */
    creditToBalance: string;
    /**
     * Total due on a transaction after credits and any payments.
     */
    balance: string;
    /**
     * Total due on a transaction after credits but before any payments.
     */
    grandTotal: string;
    /**
     * Net tax amount included in `grand_total`. Equals the full `tax` amount unless credits are applied, in which case this value is proportionally reduced.
     */
    grandTotalTax: string;
    /**
     * Total fee taken by Paddle for this transaction. `null` until the transaction is `completed` and the fee is processed.
     */
    fee: string | null;
    /**
     * Total earnings for this transaction. This is the total minus the Paddle fee. `null` until the transaction is `completed` and the fee is processed.
     */
    earnings: string | null;
    /**
     * Three-letter ISO 4217 currency code of the currency used for this transaction.
     */
    currencyCode: CurrencyCode;
}
/**
 * Breakdown of the totals for a transaction after adjustments.
 */
export interface TransactionTotalsAdjusted {
    /**
     * Subtotal before discount, tax, and deductions. If an item, unit price multiplied by quantity.
     */
    subtotal: string;
    /**
     * Total tax on the subtotal.
     */
    tax: string;
    /**
     * Total after tax.
     */
    total: string;
    /**
     * Total due after credits but before any payments.
     */
    grandTotal: string;
    /**
     * Net tax amount included in `grand_total`. Equals the full `tax` amount unless credits are applied, in which case this value is proportionally reduced.
     */
    grandTotalTax: string;
    /**
     * Total fee taken by Paddle for this transaction. `null` until the transaction is `completed` and the fee is processed.
     */
    fee: string | null;
    /**
     * Total Paddle fees retained for this adjustment.
     */
    retainedFee: string;
    /**
     * Total earnings for this transaction. This is the total minus the Paddle fee.
     * `null` until the transaction is `completed` and the fee is processed.
     */
    earnings: string | null;
    /**
     * Three-letter ISO 4217 currency code of the currency used for this transaction.
     */
    currencyCode: CurrencyCode;
}

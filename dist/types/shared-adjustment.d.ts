import type { CreatedAt, SubscriptionId, UpdatedAt } from "./shared";
import type { CurrencyCode, CurrencyCodeChargeback, CurrencyCodePayout } from "./shared-currency";
import type { CustomerId } from "./shared-customer";
import type { TransactionId, TransactionItemId, TransactionItemProration } from "./shared-transaction";
/**
 * Represents an adjustment entity.
 */
export interface Adjustment {
    id: AdjustmentId;
    /**
     * How this adjustment impacts the related transaction.
     */
    action: AdjustmentAction;
    type: AdjustmentType;
    /**
     * Paddle ID of the transaction that this adjustment is for, prefixed with `txn_`.
     */
    transactionId: TransactionId;
    /**
     * Paddle ID for the subscription related to this adjustment, prefixed with `sub_`.
     * Set automatically by Paddle based on the `subscription_id` of the related transaction.
     */
    subscriptionId: SubscriptionId | null;
    /**
     * Paddle ID for the customer related to this adjustment, prefixed with `ctm_`.
     * Set automatically by Paddle based on the `customer_id` of the related transaction.
     */
    customerId: CustomerId;
    /**
     * Why this adjustment was created. Appears in the Paddle dashboard. Retained for record-keeping purposes.
     */
    reason: string;
    /**
     * Whether this adjustment was applied to the related customer's credit balance. Only returned for `credit` adjustments.
     */
    creditAppliedToBalance?: boolean | null;
    /**
     * Three-letter ISO 4217 currency code for this adjustment. Set automatically by Paddle based on the `currency_code` of the related transaction.
     */
    currencyCode: CurrencyCode;
    status: AdjustmentStatus;
    /**
     * List of items on this adjustment. Required if `type` is not populated or set to `partial`.
     */
    items: {
        /**
         * Unique Paddle ID for this adjustment item, prefixed with `adjitm_`.
         */
        id: AdjustmentItemId;
        /**
         * Paddle ID for the transaction item that this adjustment item relates to, prefixed with `txnitm_`.
         */
        itemId: TransactionItemId;
        /**
         * Type of adjustment for this transaction item. `tax` adjustments are automatically created by Paddle.
         * Include `amount` when creating a `partial` adjustment.
         */
        type: AdjustmentItemType;
        /**
         * Amount adjusted for this transaction item. Required when item `type` is `partial`.
         */
        amount: string | null;
        /**
         * How proration was calculated for this adjustment item.
         */
        proration: TransactionItemProration | null;
        totals: AdjustmentItemTotals;
    }[];
    totals: AdjustmentTotals;
    /**
     * Breakdown of how this adjustment affects your payout balance.
     */
    payoutTotals: AdjustmentPayoutTotals | null;
    taxRatesUsed: AdjustmentTaxRatesUsed[];
    createdAt: CreatedAt;
    updatedAt: UpdatedAt;
}
export type AdjustmentAction = "credit" | "refund" | "chargeback" | "chargeback_reverse" | "chargeback_warning" | "chargeback_warning_reverse" | "credit_reverse";
export type AdjustmentId = string;
export type AdjustmentItemId = string;
/**
 * Breakdown of the total for an adjustment item.
 */
export interface AdjustmentItemTotals {
    /**
     * Amount multiplied by quantity.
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
}
export type AdjustmentItemType = "full" | "partial" | "tax" | "proration";
/**
 * Breakdown of how this adjustment affects your payout balance.
 */
export interface AdjustmentPayoutTotals {
    /**
     * Adjustment total before tax and fees.
     */
    subtotal: string;
    /**
     * Total tax on the adjustment subtotal.
     */
    tax: string;
    /**
     * Adjustment total after tax.
     */
    total: string;
    /**
     * Adjusted Paddle fee.
     */
    fee: string;
    /**
     * Paddle fees retained for this adjustment.
     */
    retainedFee: string;
    /**
     * Chargeback fees incurred for this adjustment. Only returned when the adjustment `action` is `chargeback` or `chargeback_warning`.
     */
    chargebackFee?: AdjustmentPayoutTotalsChargebackFee;
    /**
     * Adjusted payout earnings. This is the adjustment total plus adjusted Paddle fees, excluding chargeback fees.
     */
    earnings: string;
    /**
     * Three-letter ISO 4217 currency code used for the payout for this transaction. If your primary currency has changed, this reflects the primary currency at the time the transaction was billed.
     */
    currencyCode: CurrencyCodePayout;
}
export interface AdjustmentPayoutTotalsChargebackFee {
    /**
     * Chargeback fee converted into the payout currency.
     */
    amount: string;
    /**
     * Chargeback fee before conversion to the payout currency. `null` when the chargeback fee is the same as the payout currency.
     */
    original: AdjustmentPayoutTotalsChargebackFeeOriginal | null;
}
export interface AdjustmentPayoutTotalsChargebackFeeOriginal {
    /**
     * Fee amount for this chargeback in the original currency.
     */
    amount: string;
    /**
     * Three-letter ISO 4217 currency code for the original chargeback fee.
     */
    currencyCode: CurrencyCodeChargeback;
}
export type AdjustmentStatus = "pending_approval" | "approved" | "rejected" | "reversed";
/**
 * List of tax rates applied for this adjustment.
 */
export interface AdjustmentTaxRatesUsed {
    /**
     * Rate used to calculate tax for this adjustment.
     */
    taxRate: string;
    /**
     * Calculated totals for the tax applied to this adjustment.
     */
    totals: AdjustmentTaxRatesUsedItemTotals;
}
/**
 * Calculated totals for the tax applied to this adjustment.
 */
export interface AdjustmentTaxRatesUsedItemTotals {
    /**
     * Total before tax. For tax adjustments, the value is 0.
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
}
/**
 * Breakdown of the total for an adjustment.
 */
export interface AdjustmentTotals {
    /**
     * Total before tax. For tax adjustments, the value is 0.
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
     * Total fee taken by Paddle for this adjustment.
     */
    fee: string;
    /**
     * Paddle fees retained for this adjustment.
     */
    retainedFee?: string;
    /**
     * Total earnings. This is the subtotal minus the Paddle fee.
     * For tax adjustments, this value is negative, which means a positive effect in the transaction earnings.
     * This is because the fee is originally calculated from the transaction total, so if a tax adjustment is made,
     * then the fee portion of it is returned.
     */
    earnings: string;
    /**
     * Three-letter ISO 4217 currency code used for this adjustment.
     */
    currencyCode: CurrencyCode;
}
export type AdjustmentType = "full" | "partial";

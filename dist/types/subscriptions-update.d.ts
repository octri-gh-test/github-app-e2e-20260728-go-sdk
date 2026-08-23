import type { CurrencyCode } from "./shared-currency";
import type { Money } from "./shared-money";
/**
 * Impact of this subscription change. Includes whether the change results in a charge or credit, and totals for prorated amounts.
 */
export interface UpdateSummary {
    /**
     * Details of any credit adjustments created for this update. Paddle creates adjustments against existing transactions when prorating.
     */
    credit: Money;
    /**
     * Details of the transaction to be created for this update. Paddle creates a transaction to bill for new charges.
     */
    charge: Money;
    /**
     * Details of the result of credits and charges. Where the total of any credit adjustments is greater than the total charge, the result is a prorated credit; otherwise, the result is a prorated charge.
     */
    result: UpdateSummaryResult;
}
/**
 * Details of the result of credits and charges. Where the total of any credit adjustments is greater than the total charge, the result is a prorated credit; otherwise, the result is a prorated charge.
 */
export interface UpdateSummaryResult {
    /**
     * Whether the subscription change results in a prorated credit or a charge.
     */
    action: UpdateSummaryResultAction;
    /**
     * Amount representing the result of this update, either a charge or a credit.
     */
    amount: string;
    /**
     * Three-letter ISO 4217 currency code for the transaction or adjustment.
     */
    currencyCode: CurrencyCode;
}
export type UpdateSummaryResultAction = "credit" | "charge";

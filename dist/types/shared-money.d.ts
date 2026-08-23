import type { CurrencyCode } from "./shared-currency";
/**
 * A base representation of monetary value unformatted in the lowest denomination with currency code.
 */
export interface Money {
    /**
     * Amount in the lowest denomination for the currency, e.g. 10 USD = 1000 (cents). Although represented as a string, this value must be a valid integer.
     */
    amount: string;
    /**
     * Supported three-letter ISO 4217 currency code.
     */
    currencyCode: CurrencyCode;
}
/**
 * A representation of monetary value unformatted in the lowest denomination with optional currency code.
 */
export interface MoneyOptionalCurrency {
    /**
     * Amount in the lowest denomination for the currency, e.g. 10 USD = 1000 (cents). Although represented as a string, this value must be a valid integer.
     */
    amount: string;
    /**
     * Supported three-letter ISO 4217 currency code.
     */
    currencyCode?: CurrencyCode;
}

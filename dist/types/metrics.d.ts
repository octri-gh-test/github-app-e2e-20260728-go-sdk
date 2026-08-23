import type { Timestamp, UpdatedAt } from "./shared";
import type { CurrencyCode } from "./shared-currency";
export type MetricsInterval = "day";
/**
 * Active subscribers metrics timeseries with count for each datapoint.
 */
export interface MetricsTimeseriesActiveSubscribers {
    /**
     * Array of datapoints. Empty if `to` and `from` are the same.
     */
    timeseries: MetricsTimeseriesActiveSubscribersDatapoint[];
    /**
     * RFC 3339 datetime string for when this timeseries starts (inclusive).
     */
    startsAt: Timestamp;
    /**
     * RFC 3339 datetime string for when this timeseries ends (exclusive).
     */
    endsAt: Timestamp;
    /**
     * Granularity for this timeseries.
     */
    interval: MetricsInterval;
    /**
     * RFC 3339 datetime string of the last successful data refresh for this metric.
     */
    updatedAt: UpdatedAt;
}
/**
 * A single datapoint in an active subscribers metrics timeseries.
 */
export interface MetricsTimeseriesActiveSubscribersDatapoint {
    /**
     * RFC 3339 datetime string for this datapoint.
     */
    timestamp: Timestamp;
    /**
     * Number of active subscribers for this datapoint.
     */
    count: number;
}
/**
 * Chargeback metrics timeseries with count for each datapoint.
 */
export interface MetricsTimeseriesChargebacks {
    /**
     * Array of datapoints. Empty if `to` and `from` are the same.
     */
    timeseries: MetricsTimeseriesChargebacksDatapoint[];
    /**
     * RFC 3339 datetime string for when this timeseries starts (inclusive).
     */
    startsAt: Timestamp;
    /**
     * RFC 3339 datetime string for when this timeseries ends (exclusive).
     */
    endsAt: Timestamp;
    /**
     * Granularity for this timeseries.
     */
    interval: MetricsInterval;
    /**
     * RFC 3339 datetime string of the last successful data refresh for this metric.
     */
    updatedAt: UpdatedAt;
}
/**
 * A single datapoint in a chargeback metrics timeseries.
 */
export interface MetricsTimeseriesChargebacksDatapoint {
    /**
     * RFC 3339 datetime string for this datapoint.
     */
    timestamp: Timestamp;
    /**
     * Number of chargebacks for this datapoint.
     */
    count: number;
}
/**
 * Checkout conversion metrics timeseries with count, completed count, and rate for each datapoint.
 */
export interface MetricsTimeseriesCheckoutConversion {
    /**
     * Array of datapoints. Empty if `to` and `from` are the same.
     */
    timeseries: MetricsTimeseriesCheckoutConversionDatapoint[];
    /**
     * RFC 3339 datetime string for when this timeseries starts (inclusive).
     */
    startsAt: Timestamp;
    /**
     * RFC 3339 datetime string for when this timeseries ends (exclusive).
     */
    endsAt: Timestamp;
    /**
     * Granularity for this timeseries.
     */
    interval: MetricsInterval;
    /**
     * RFC 3339 datetime string of the last successful data refresh for this metric.
     */
    updatedAt: UpdatedAt;
}
/**
 * A single datapoint in a checkout conversion metrics timeseries.
 */
export interface MetricsTimeseriesCheckoutConversionDatapoint {
    /**
     * RFC 3339 datetime string for this datapoint.
     */
    timestamp: Timestamp;
    /**
     * Total number of checkouts in this period.
     */
    count: number;
    /**
     * Number of checkouts completed in this period.
     */
    completedCount: number;
    /**
     * Conversion rate for this period. Calculated by dividing `completed_count` by `count`.
     */
    rate: string;
}
/**
 * Monthly recurring revenue metrics timeseries with amount for each datapoint.
 */
export interface MetricsTimeseriesMonthlyRecurringRevenue {
    /**
     * Supported three-letter ISO 4217 currency code for this metric. Returned in your primary balance currency, converted using the exchange rate at the time of each transaction. If your primary balance currency changes, amounts continue to be returned in the previous currency until the next payout period begins.
     */
    currencyCode: CurrencyCode;
    /**
     * Array of datapoints. Empty if `to` and `from` are the same.
     */
    timeseries: MetricsTimeseriesMonthlyRecurringRevenueDatapoint[];
    /**
     * RFC 3339 datetime string for when this timeseries starts (inclusive).
     */
    startsAt: Timestamp;
    /**
     * RFC 3339 datetime string for when this timeseries ends (exclusive).
     */
    endsAt: Timestamp;
    /**
     * Granularity for this timeseries.
     */
    interval: MetricsInterval;
    /**
     * RFC 3339 datetime string of the last successful data refresh for this metric.
     */
    updatedAt: UpdatedAt;
}
/**
 * Monthly recurring revenue change metrics timeseries with amount for each datapoint.
 */
export interface MetricsTimeseriesMonthlyRecurringRevenueChange {
    /**
     * Supported three-letter ISO 4217 currency code for this metric. Returned in your primary balance currency, converted using the exchange rate at the time of each transaction. If your primary balance currency changes, amounts continue to be returned in the previous currency until the next payout period begins.
     */
    currencyCode: CurrencyCode;
    /**
     * Array of datapoints. Empty if `to` and `from` are the same.
     */
    timeseries: MetricsTimeseriesMonthlyRecurringRevenueDatapoint[];
    /**
     * RFC 3339 datetime string for when this timeseries starts (inclusive).
     */
    startsAt: Timestamp;
    /**
     * RFC 3339 datetime string for when this timeseries ends (exclusive).
     */
    endsAt: Timestamp;
    /**
     * Granularity for this timeseries.
     */
    interval: MetricsInterval;
    /**
     * RFC 3339 datetime string of the last successful data refresh for this metric.
     */
    updatedAt: UpdatedAt;
}
/**
 * A single datapoint in a monthly recurring revenue metrics timeseries. Used by both MRR and MRR change endpoints.
 */
export interface MetricsTimeseriesMonthlyRecurringRevenueDatapoint {
    /**
     * RFC 3339 datetime string for this datapoint.
     */
    timestamp: Timestamp;
    /**
     * Amount for this datapoint in the lowest denomination for a currency.
     */
    amount: string;
}
/**
 * Refund metrics timeseries with amount for each datapoint.
 */
export interface MetricsTimeseriesRefunds {
    /**
     * Supported three-letter ISO 4217 currency code for this metric. Returned in your primary balance currency, converted using the current exchange rate.
     */
    currencyCode: CurrencyCode;
    /**
     * Array of datapoints. Empty if `to` and `from` are the same.
     */
    timeseries: MetricsTimeseriesRefundsDatapoint[];
    /**
     * RFC 3339 datetime string for when this timeseries starts (inclusive).
     */
    startsAt: Timestamp;
    /**
     * RFC 3339 datetime string for when this timeseries ends (exclusive).
     */
    endsAt: Timestamp;
    /**
     * Granularity for this timeseries.
     */
    interval: MetricsInterval;
    /**
     * RFC 3339 datetime string of the last successful data refresh for this metric.
     */
    updatedAt: UpdatedAt;
}
/**
 * A single datapoint in a refund metrics timeseries.
 */
export interface MetricsTimeseriesRefundsDatapoint {
    /**
     * RFC 3339 datetime string for this datapoint.
     */
    timestamp: Timestamp;
    /**
     * Amount for this datapoint in the lowest denomination for a currency.
     */
    amount: string;
}
/**
 * Revenue metrics timeseries with amount and transaction count for each datapoint.
 */
export interface MetricsTimeseriesRevenue {
    /**
     * Supported three-letter ISO 4217 currency code for this metric. Returned in your primary balance currency, converted using the current exchange rate.
     */
    currencyCode: CurrencyCode;
    /**
     * Array of datapoints. Empty if `to` and `from` are the same.
     */
    timeseries: MetricsTimeseriesRevenueDatapoint[];
    /**
     * RFC 3339 datetime string for when this timeseries starts (inclusive).
     */
    startsAt: Timestamp;
    /**
     * RFC 3339 datetime string for when this timeseries ends (exclusive).
     */
    endsAt: Timestamp;
    /**
     * Granularity for this timeseries.
     */
    interval: MetricsInterval;
    /**
     * RFC 3339 datetime string of the last successful data refresh for this metric.
     */
    updatedAt: UpdatedAt;
}
/**
 * A single datapoint in a revenue metrics timeseries.
 */
export interface MetricsTimeseriesRevenueDatapoint {
    /**
     * RFC 3339 datetime string for this datapoint.
     */
    timestamp: Timestamp;
    /**
     * Amount for this datapoint in the lowest denomination for a currency.
     */
    amount: string;
    /**
     * Number of transactions for this datapoint.
     */
    count: number;
}

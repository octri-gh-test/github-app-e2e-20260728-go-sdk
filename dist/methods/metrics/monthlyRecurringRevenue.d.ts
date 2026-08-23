import { MetricsTimeseriesMonthlyRecurringRevenue } from "../../types/metrics";
import { Meta } from "../../types/shared";
export interface GetMetricsMonthlyRecurringRevenueParams {
    from: Date;
    to: Date;
}
/**
 * Get MRR (monthly recurring revenue) metrics
 *
 * Returns timeseries data for monthly recurring revenue in a given date range.
 * Trends have a daily granularity. Current monthly recurring revenue total.
 * Includes new subscriptions, upgrades, downgrades and churn. Does not include
 * one-time payments or deductions for Paddle fees. When `to` and `from` are the
 * same, returns an empty timeseries.
 *
 * @param from - Return data from a specific date. Pass an RFC 3339 full-date
 *   string. Interpreted at 00:00 UTC. Must be before or the same as `to`.
 * @param to - Return data up to a specific date. Pass an RFC 3339 full-date
 *   string. Interpreted as 00:00 UTC. Must be after or the same as `from`.
 */
export declare function getMetricsMonthlyRecurringRevenue({ from, to }: GetMetricsMonthlyRecurringRevenueParams): Promise<{
    /**
     * Monthly recurring revenue metrics timeseries with amount for each datapoint.
     */
    data: MetricsTimeseriesMonthlyRecurringRevenue;
    /**
     * Information about this response.
     */
    meta: Meta;
}>;

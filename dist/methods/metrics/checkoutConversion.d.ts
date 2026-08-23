import { MetricsTimeseriesCheckoutConversion } from "../../types/metrics";
import { Meta } from "../../types/shared";
export interface GetMetricsCheckoutConversionParams {
    from: Date;
    to: Date;
}
/**
 * Get checkout conversion metrics
 *
 * Returns timeseries data for checkout conversion in a given date range. Trends
 * have a daily granularity. The conversion rate for checkouts in the period. A
 * checkout is considered converted when a payment is successfully completed. When
 * `to` and `from` are the same, returns an empty timeseries.
 *
 * @param from - Return data from a specific date. Pass an RFC 3339 full-date
 *   string. Interpreted at 00:00 UTC. Must be before or the same as `to`.
 * @param to - Return data up to a specific date. Pass an RFC 3339 full-date
 *   string. Interpreted as 00:00 UTC. Must be after or the same as `from`.
 */
export declare function getMetricsCheckoutConversion({ from, to }: GetMetricsCheckoutConversionParams): Promise<{
    /**
     * Checkout conversion metrics timeseries with count, completed count, and rate for each datapoint.
     */
    data: MetricsTimeseriesCheckoutConversion;
    /**
     * Information about this response.
     */
    meta: Meta;
}>;

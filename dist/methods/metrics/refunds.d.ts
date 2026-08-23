import { MetricsTimeseriesRefunds } from "../../types/metrics";
import { Meta } from "../../types/shared";
export interface GetMetricsRefundsParams {
    from: Date;
    to: Date;
}
/**
 * Get refund metrics
 *
 * Returns timeseries data for refunds in a given date range. Trends have a daily
 * granularity. The transaction subtotal (base cost minus discounts excluding taxes
 * and fees) of refunded products returned to the customer. This does not include
 * chargebacks. When `to` and `from` are the same, returns an empty timeseries.
 *
 * @param from - Return data from a specific date. Pass an RFC 3339 full-date
 *   string. Interpreted at 00:00 UTC. Must be before or the same as `to`.
 * @param to - Return data up to a specific date. Pass an RFC 3339 full-date
 *   string. Interpreted as 00:00 UTC. Must be after or the same as `from`.
 */
export declare function getMetricsRefunds({ from, to }: GetMetricsRefundsParams): Promise<{
    /**
     * Refund metrics timeseries with amount for each datapoint.
     */
    data: MetricsTimeseriesRefunds;
    /**
     * Information about this response.
     */
    meta: Meta;
}>;

import { MetricsTimeseriesCheckoutConversion } from "../../types/metrics";
import { Meta } from "../../types/shared";
import { sdkRequest } from "../../client";
import { validateDate } from "../../validation";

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
export async function getMetricsCheckoutConversion({ from, to }: GetMetricsCheckoutConversionParams): Promise<{
  /**
   * Checkout conversion metrics timeseries with count, completed count, and rate for each datapoint.
   */
  data: MetricsTimeseriesCheckoutConversion;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  validateDate("from", from);

  validateDate("to", to);

  const _resp = await sdkRequest<{
  /**
   * Checkout conversion metrics timeseries with count, completed count, and rate for each datapoint.
   */
  data: MetricsTimeseriesCheckoutConversion;
  /**
   * Information about this response.
   */
  meta: Meta;
}>({
    method: "GET",
    path: `/metrics/checkout-conversion`,
    operationId: "getMetricsCheckoutConversion",
    query: {
      "from": from,
      "to": to,
    },
  });
  return _resp.data;
}

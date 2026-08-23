import { MetricsTimeseriesRevenue } from "../../types/metrics";
import { Meta } from "../../types/shared";
import type { ClientConfig } from "../../client";
import { queryValue, sdkRequest } from "../../client";
import { validateDate } from "../../validation";

export interface GetMetricsRevenueParams {
  from: Date;
  to: Date;
}

/**
 * Get net revenue metrics
 *
 * Returns timeseries data for revenue in a given date range. Trends have a daily granularity. Net revenue from completed payments (e.g. single purchase, subscription, B2B invoices) after tax & fees have been deducted, but before adjustments such as refunds or chargebacks. When `to` and `from` are the same, returns an empty timeseries.
 *
 * @param from - Return data from a specific date. Pass an RFC 3339 full-date
 *   string. Interpreted at 00:00 UTC. Must be before or the same as `to`.
 * @param to - Return data up to a specific date. Pass an RFC 3339 full-date
 *   string. Interpreted as 00:00 UTC. Must be after or the same as `from`.
 */
export async function getMetricsRevenue(
  config: ClientConfig,
  { from, to }: GetMetricsRevenueParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  /**
   * Revenue metrics timeseries with amount and transaction count for each datapoint.
   */
  data: MetricsTimeseriesRevenue;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  validateDate("from", from);

  validateDate("to", to);

  const _resp = await sdkRequest<{
    /**
     * Revenue metrics timeseries with amount and transaction count for each datapoint.
     */
    data: MetricsTimeseriesRevenue;
    /**
     * Information about this response.
     */
    meta: Meta;
  }>({
    method: "GET",
    path: `/metrics/revenue`,
    operationId: "getMetricsRevenue",
    responseDecoder: "json",
    query: {
      from: queryValue(from, "form", false),
      to: queryValue(to, "form", false),
    },
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export class MetricsRevenueNamespace {
  constructor(private readonly _config: ClientConfig) {}

  /**
   * Get net revenue metrics
   *
   * Returns timeseries data for revenue in a given date range. Trends have a daily granularity. Net revenue from completed payments (e.g. single purchase, subscription, B2B invoices) after tax & fees have been deducted, but before adjustments such as refunds or chargebacks. When `to` and `from` are the same, returns an empty timeseries.
   */
  getMetrics(
    params: GetMetricsRevenueParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof getMetricsRevenue> {
    return getMetricsRevenue(this._config, params, requestOptions);
  }
}

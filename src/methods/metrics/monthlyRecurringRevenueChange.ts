import { MetricsTimeseriesMonthlyRecurringRevenueChange } from "../../types/metrics";
import { Meta } from "../../types/shared";
import type { ClientConfig } from "../../client";
import { queryValue, sdkRequest } from "../../client";
import { validateDate } from "../../validation";

export interface GetMetricsMonthlyRecurringRevenueChangeParams {
  from: Date;
  to: Date;
}

/**
 * Get MRR change (monthly recurring revenue change) metrics
 *
 * Returns timeseries data for monthly recurring revenue change in a given date range. Trends have a daily granularity. Monthly recurring revenue (MRR) change compared to the same time interval last month. When `to` and `from` are the same, returns an empty timeseries.
 *
 * @param from - Return data from a specific date. Pass an RFC 3339 full-date
 *   string. Interpreted at 00:00 UTC. Must be before or the same as `to`.
 * @param to - Return data up to a specific date. Pass an RFC 3339 full-date
 *   string. Interpreted as 00:00 UTC. Must be after or the same as `from`.
 */
export async function getMetricsMonthlyRecurringRevenueChange(
  config: ClientConfig,
  { from, to }: GetMetricsMonthlyRecurringRevenueChangeParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  /**
   * Monthly recurring revenue change metrics timeseries with amount for each datapoint.
   */
  data: MetricsTimeseriesMonthlyRecurringRevenueChange;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  validateDate("from", from);

  validateDate("to", to);

  const _resp = await sdkRequest<{
    /**
     * Monthly recurring revenue change metrics timeseries with amount for each datapoint.
     */
    data: MetricsTimeseriesMonthlyRecurringRevenueChange;
    /**
     * Information about this response.
     */
    meta: Meta;
  }>({
    method: "GET",
    path: `/metrics/monthly-recurring-revenue-change`,
    operationId: "getMetricsMonthlyRecurringRevenueChange",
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

export class MetricsMonthlyRecurringRevenueChangeNamespace {
  constructor(private readonly _config: ClientConfig) {}

  /**
   * Get MRR change (monthly recurring revenue change) metrics
   *
   * Returns timeseries data for monthly recurring revenue change in a given date range. Trends have a daily granularity. Monthly recurring revenue (MRR) change compared to the same time interval last month. When `to` and `from` are the same, returns an empty timeseries.
   */
  getMetrics(
    params: GetMetricsMonthlyRecurringRevenueChangeParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof getMetricsMonthlyRecurringRevenueChange> {
    return getMetricsMonthlyRecurringRevenueChange(this._config, params, requestOptions);
  }
}

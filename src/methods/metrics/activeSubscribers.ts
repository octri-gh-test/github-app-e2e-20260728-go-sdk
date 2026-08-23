import { MetricsTimeseriesActiveSubscribers } from "../../types/metrics";
import { Meta } from "../../types/shared";
import type { ClientConfig } from "../../client";
import { queryValue, sdkRequest } from "../../client";
import { validateDate } from "../../validation";

export interface GetMetricsActiveSubscribersParams {
  from: Date;
  to: Date;
}

/**
 * Get active subscribers metrics
 *
 * Returns timeseries data for active subscriber counts in a given date range. Trends have a daily granularity. Current number of paying users with active subscriptions (does not include trialling users). When `to` and `from` are the same, returns an empty timeseries.
 *
 * @param from - Return data from a specific date. Pass an RFC 3339 full-date
 *   string. Interpreted at 00:00 UTC. Must be before or the same as `to`.
 * @param to - Return data up to a specific date. Pass an RFC 3339 full-date
 *   string. Interpreted as 00:00 UTC. Must be after or the same as `from`.
 */
export async function getMetricsActiveSubscribers(
  config: ClientConfig,
  { from, to }: GetMetricsActiveSubscribersParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  /**
   * Active subscribers metrics timeseries with count for each datapoint.
   */
  data: MetricsTimeseriesActiveSubscribers;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  validateDate("from", from);

  validateDate("to", to);

  const _resp = await sdkRequest<{
    /**
     * Active subscribers metrics timeseries with count for each datapoint.
     */
    data: MetricsTimeseriesActiveSubscribers;
    /**
     * Information about this response.
     */
    meta: Meta;
  }>({
    method: "GET",
    path: `/metrics/active-subscribers`,
    operationId: "getMetricsActiveSubscribers",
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

export class MetricsActiveSubscribersNamespace {
  constructor(private readonly _config: ClientConfig) {}

  /**
   * Get active subscribers metrics
   *
   * Returns timeseries data for active subscriber counts in a given date range. Trends have a daily granularity. Current number of paying users with active subscriptions (does not include trialling users). When `to` and `from` are the same, returns an empty timeseries.
   */
  getMetrics(
    params: GetMetricsActiveSubscribersParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof getMetricsActiveSubscribers> {
    return getMetricsActiveSubscribers(this._config, params, requestOptions);
  }
}

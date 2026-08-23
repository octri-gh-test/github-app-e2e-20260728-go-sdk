import { MetricsTimeseriesChargebacks } from "../../types/metrics";
import { Meta } from "../../types/shared";
import { sdkRequest } from "../../client";
import { validateDate } from "../../validation";

export interface GetMetricsChargebacksParams {
  from: Date;
  to: Date;
}

/**
 * Get chargeback metrics
 *
 * Returns timeseries data for chargebacks in a given date range. Trends have a
 * daily granularity. Total number of chargebacks received for the period. Does not
 * include pre-chargeback alerts or chargeback reversals. When `to` and `from` are
 * the same, returns an empty timeseries.
 *
 * @param from - Return data from a specific date. Pass an RFC 3339 full-date
 *   string. Interpreted at 00:00 UTC. Must be before or the same as `to`.
 * @param to - Return data up to a specific date. Pass an RFC 3339 full-date
 *   string. Interpreted as 00:00 UTC. Must be after or the same as `from`.
 */
export async function getMetricsChargebacks({ from, to }: GetMetricsChargebacksParams): Promise<{
  /**
   * Chargeback metrics timeseries with count for each datapoint.
   */
  data: MetricsTimeseriesChargebacks;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  validateDate("from", from);

  validateDate("to", to);

  const _resp = await sdkRequest<{
  /**
   * Chargeback metrics timeseries with count for each datapoint.
   */
  data: MetricsTimeseriesChargebacks;
  /**
   * Information about this response.
   */
  meta: Meta;
}>({
    method: "GET",
    path: `/metrics/chargebacks`,
    operationId: "getMetricsChargebacks",
    query: {
      "from": from,
      "to": to,
    },
  });
  return _resp.data;
}

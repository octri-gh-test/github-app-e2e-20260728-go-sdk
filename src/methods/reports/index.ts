import { ReportStatusQueryEnum } from "../../types/reports-report-status";
import { Report, ReportCreate } from "../../types/reports-report";
import { Meta, PaginatedMeta } from "../../types/shared";
import type { ClientConfig } from "../../client";
import { encodePathSegment, queryValue, sdkRequest, serializeHeaders } from "../../client";
import { validateRange } from "../../validation";

export interface ListReportsParams {
  after?: string;
  perPage?: number;
  orderBy?: string;
  status?: ReportStatusQueryEnum[];
  skipCount?: string;
}

/**
 * List reports
 *
 * Returns a paginated list of reports. Use the query parameters to page through results. By default, Paddle returns reports that are `pending` or `ready`. Use the `status` query parameter to return reports that are `failed`, `expired`, or `deleted`.
 *
 * @param after - Return entities after the specified Paddle ID when working with
 *   paginated endpoints. Used in the `meta.pagination.next` URL in responses for
 *   list operations.
 * @param perPage - Set how many entities are returned per page. Paddle returns
 *   the maximum number of results if a number greater than the maximum is
 *   requested. Check `meta.pagination.per_page` in the response to see how many
 *   were returned. Default: `50`; Maximum: `200`.
 * @param orderBy - Order returned entities by the specified field and direction
 *   (`[ASC]` or `[DESC]`). For example, `?order_by=id[ASC]`. Valid fields for
 *   ordering: `id`.
 * @param status - Return entities that match the specified status. Use a
 *   comma-separated list to specify multiple status values.
 * @param skipCount - Set to `true` to skip the count query on list operations.
 *   When set, `meta.pagination.estimated_total` returns `-1` instead of an exact
 *   count.
 */
export async function listReports(
  config: ClientConfig,
  { after, perPage, orderBy, status, skipCount }: ListReportsParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  data: Report[];
  /**
   * Information about this response.
   */
  meta: PaginatedMeta;
}> {
  if (perPage != null) {
    validateRange("per_page", perPage, { max: 200 });
  }

  const _resp = await sdkRequest<{
    data: Report[];
    /**
     * Information about this response.
     */
    meta: PaginatedMeta;
  }>({
    method: "GET",
    path: `/reports`,
    operationId: "listReports",
    responseDecoder: "json",
    query: {
      after: queryValue(after, "form", false),
      per_page: queryValue(perPage, "form", false),
      order_by: queryValue(orderBy, "form", false),
      status: queryValue(status, "form", false),
    },
    headers: serializeHeaders({ "Skip-Count": skipCount }),
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

/**
 * Create a report
 *
 * Creates a new report. Reports are created as `pending` initially while Paddle generates your report. They move to `ready` when they're ready to download. You can download a report when it's ready using the [get a CSV file for a report operation](https://developer.paddle.com/api-reference/reports/get-report-csv). If successful, your response includes a copy of the new report entity.
 */
export async function createReport(
  config: ClientConfig,
  body: ReportCreate,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  /**
   * Represents a report entity.
   */
  data: Report;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  const _resp = await sdkRequest<{
    /**
     * Represents a report entity.
     */
    data: Report;
    /**
     * Information about this response.
     */
    meta: Meta;
  }>({
    method: "POST",
    path: `/reports`,
    operationId: "createReport",
    responseDecoder: "json",
    body,
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export interface GetReportParams {
  reportId: string;
}

/**
 * Get a report
 *
 * Returns a report using its ID.
 *
 * @param reportId - Paddle ID of the report entity.
 */
export async function getReport(
  config: ClientConfig,
  { reportId }: GetReportParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  /**
   * Represents a report entity.
   */
  data: Report;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  const _resp = await sdkRequest<{
    /**
     * Represents a report entity.
     */
    data: Report;
    /**
     * Information about this response.
     */
    meta: Meta;
  }>({
    method: "GET",
    path: `/reports/${encodePathSegment(reportId)}`,
    operationId: "getReport",
    responseDecoder: "json",
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export * from "./downloadUrl";
import { ReportsDownloadUrlNamespace } from "./downloadUrl";

export class ReportsNamespace {
  readonly downloadUrl: ReportsDownloadUrlNamespace;

  constructor(private readonly _config: ClientConfig) {
    this.downloadUrl = new ReportsDownloadUrlNamespace(this._config);
  }

  /**
   * List reports
   *
   * Returns a paginated list of reports. Use the query parameters to page through results. By default, Paddle returns reports that are `pending` or `ready`. Use the `status` query parameter to return reports that are `failed`, `expired`, or `deleted`.
   */
  list(
    params: ListReportsParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof listReports> {
    return listReports(this._config, params, requestOptions);
  }
  /**
   * Create a report
   *
   * Creates a new report. Reports are created as `pending` initially while Paddle generates your report. They move to `ready` when they're ready to download. You can download a report when it's ready using the [get a CSV file for a report operation](https://developer.paddle.com/api-reference/reports/get-report-csv). If successful, your response includes a copy of the new report entity.
   */
  create(
    body: ReportCreate,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof createReport> {
    return createReport(this._config, body, requestOptions);
  }
  /**
   * Get a report
   *
   * Returns a report using its ID.
   */
  get(
    params: GetReportParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof getReport> {
    return getReport(this._config, params, requestOptions);
  }
}

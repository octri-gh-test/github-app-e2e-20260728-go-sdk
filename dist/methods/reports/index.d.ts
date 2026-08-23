import { ReportStatusQueryEnum } from "../../types/reports-report-status";
import { Report, ReportCreate } from "../../types/reports-report";
import { Meta, PaginatedMeta } from "../../types/shared";
export interface ListReportsParams {
    after?: string;
    perPage?: number;
    orderBy?: string;
    status?: ReportStatusQueryEnum[];
}
/**
 * List reports
 *
 * Returns a paginated list of reports. Use the query parameters to page through
 * results. By default, Paddle returns reports that are `pending` or `ready`. Use
 * the `status` query parameter to return reports that are `failed`, `expired`, or
 * `deleted`.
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
 */
export declare function listReports({ after, perPage, orderBy, status }: ListReportsParams): Promise<{
    data: Report[];
    /**
     * Information about this response.
     */
    meta: PaginatedMeta;
}>;
/**
 * Create a report
 *
 * Creates a new report. Reports are created as `pending` initially while Paddle
 * generates your report. They move to `ready` when they're ready to download. You
 * can download a report when it's ready using the [get a CSV file for a report
 * operation](https://developer.paddle.com/api-reference/reports/get-report-csv).
 * If successful, your response includes a copy of the new report entity.
 */
export declare function createReport(body: ReportCreate): Promise<{
    /**
     * Represents a report entity.
     */
    data: Report;
    /**
     * Information about this response.
     */
    meta: Meta;
}>;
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
export declare function getReport({ reportId }: GetReportParams): Promise<{
    /**
     * Represents a report entity.
     */
    data: Report;
    /**
     * Information about this response.
     */
    meta: Meta;
}>;
export * from "./downloadUrl";

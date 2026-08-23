"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.listReports = listReports;
exports.createReport = createReport;
exports.getReport = getReport;
const client_1 = require("../../client");
const validation_1 = require("../../validation");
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
async function listReports({ after, perPage, orderBy, status }) {
    if (perPage != null) {
        (0, validation_1.validateRange)("per_page", perPage, { max: 200 });
    }
    const _resp = await (0, client_1.sdkRequest)({
        method: "GET",
        path: `/reports`,
        operationId: "listReports",
        query: {
            "after": after,
            "per_page": perPage,
            "order_by": orderBy,
            "status": status,
        },
    });
    return _resp.data;
}
/**
 * Create a report
 *
 * Creates a new report. Reports are created as `pending` initially while Paddle
 * generates your report. They move to `ready` when they're ready to download. You
 * can download a report when it's ready using the [get a CSV file for a report
 * operation](https://developer.paddle.com/api-reference/reports/get-report-csv).
 * If successful, your response includes a copy of the new report entity.
 */
async function createReport(body) {
    const _resp = await (0, client_1.sdkRequest)({
        method: "POST",
        path: `/reports`,
        operationId: "createReport",
        body,
    });
    return _resp.data;
}
/**
 * Get a report
 *
 * Returns a report using its ID.
 *
 * @param reportId - Paddle ID of the report entity.
 */
async function getReport({ reportId }) {
    const _resp = await (0, client_1.sdkRequest)({
        method: "GET",
        path: `/reports/${encodeURIComponent(String(reportId))}`,
        operationId: "getReport",
    });
    return _resp.data;
}
__exportStar(require("./downloadUrl"), exports);

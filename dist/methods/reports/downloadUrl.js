"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getReportCsv = getReportCsv;
const client_1 = require("../../client");
/**
 * Get a CSV file for a report
 *
 * Returns a link to a CSV file for a report. Only returned for reports that are
 * `ready`. This means Paddle has completed processing the report and it's ready to
 * download. The link returned is not a permanent link. It expires after 3 minutes.
 *
 * @param reportId - Paddle ID of the report entity.
 */
async function getReportCsv({ reportId }) {
    const _resp = await (0, client_1.sdkRequest)({
        method: "GET",
        path: `/reports/${encodeURIComponent(String(reportId))}/download-url`,
        operationId: "getReportCsv",
    });
    return (0, client_1.fromWire)(_resp.data, "GetReportCsvResponse");
}

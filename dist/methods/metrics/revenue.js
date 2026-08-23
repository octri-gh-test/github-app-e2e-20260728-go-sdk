"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMetricsRevenue = getMetricsRevenue;
const client_1 = require("../../client");
const validation_1 = require("../../validation");
/**
 * Get net revenue metrics
 *
 * Returns timeseries data for revenue in a given date range. Trends have a daily
 * granularity. Net revenue from completed payments (e.g. single purchase,
 * subscription, B2B invoices) after tax & fees have been deducted, but before
 * adjustments such as refunds or chargebacks. When `to` and `from` are the same,
 * returns an empty timeseries.
 *
 * @param from - Return data from a specific date. Pass an RFC 3339 full-date
 *   string. Interpreted at 00:00 UTC. Must be before or the same as `to`.
 * @param to - Return data up to a specific date. Pass an RFC 3339 full-date
 *   string. Interpreted as 00:00 UTC. Must be after or the same as `from`.
 */
async function getMetricsRevenue({ from, to }) {
    (0, validation_1.validateDate)("from", from);
    (0, validation_1.validateDate)("to", to);
    const _resp = await (0, client_1.sdkRequest)({
        method: "GET",
        path: `/metrics/revenue`,
        operationId: "getMetricsRevenue",
        query: {
            "from": from,
            "to": to,
        },
    });
    return _resp.data;
}

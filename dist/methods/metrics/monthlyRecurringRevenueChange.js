"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMetricsMonthlyRecurringRevenueChange = getMetricsMonthlyRecurringRevenueChange;
const client_1 = require("../../client");
const validation_1 = require("../../validation");
/**
 * Get MRR change (monthly recurring revenue change) metrics
 *
 * Returns timeseries data for monthly recurring revenue change in a given date
 * range. Trends have a daily granularity. Monthly recurring revenue (MRR) change
 * compared to the same time interval last month. When `to` and `from` are the
 * same, returns an empty timeseries.
 *
 * @param from - Return data from a specific date. Pass an RFC 3339 full-date
 *   string. Interpreted at 00:00 UTC. Must be before or the same as `to`.
 * @param to - Return data up to a specific date. Pass an RFC 3339 full-date
 *   string. Interpreted as 00:00 UTC. Must be after or the same as `from`.
 */
async function getMetricsMonthlyRecurringRevenueChange({ from, to }) {
    (0, validation_1.validateDate)("from", from);
    (0, validation_1.validateDate)("to", to);
    const _resp = await (0, client_1.sdkRequest)({
        method: "GET",
        path: `/metrics/monthly-recurring-revenue-change`,
        operationId: "getMetricsMonthlyRecurringRevenueChange",
        query: {
            "from": from,
            "to": to,
        },
    });
    return _resp.data;
}

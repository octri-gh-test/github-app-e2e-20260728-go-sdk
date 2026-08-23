"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMetricsMonthlyRecurringRevenue = getMetricsMonthlyRecurringRevenue;
const client_1 = require("../../client");
const validation_1 = require("../../validation");
/**
 * Get MRR (monthly recurring revenue) metrics
 *
 * Returns timeseries data for monthly recurring revenue in a given date range.
 * Trends have a daily granularity. Current monthly recurring revenue total.
 * Includes new subscriptions, upgrades, downgrades and churn. Does not include
 * one-time payments or deductions for Paddle fees. When `to` and `from` are the
 * same, returns an empty timeseries.
 *
 * @param from - Return data from a specific date. Pass an RFC 3339 full-date
 *   string. Interpreted at 00:00 UTC. Must be before or the same as `to`.
 * @param to - Return data up to a specific date. Pass an RFC 3339 full-date
 *   string. Interpreted as 00:00 UTC. Must be after or the same as `from`.
 */
async function getMetricsMonthlyRecurringRevenue({ from, to }) {
    (0, validation_1.validateDate)("from", from);
    (0, validation_1.validateDate)("to", to);
    const _resp = await (0, client_1.sdkRequest)({
        method: "GET",
        path: `/metrics/monthly-recurring-revenue`,
        operationId: "getMetricsMonthlyRecurringRevenue",
        query: {
            "from": from,
            "to": to,
        },
    });
    return _resp.data;
}

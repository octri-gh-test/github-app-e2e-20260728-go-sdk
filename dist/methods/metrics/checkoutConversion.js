"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMetricsCheckoutConversion = getMetricsCheckoutConversion;
const client_1 = require("../../client");
const validation_1 = require("../../validation");
/**
 * Get checkout conversion metrics
 *
 * Returns timeseries data for checkout conversion in a given date range. Trends
 * have a daily granularity. The conversion rate for checkouts in the period. A
 * checkout is considered converted when a payment is successfully completed. When
 * `to` and `from` are the same, returns an empty timeseries.
 *
 * @param from - Return data from a specific date. Pass an RFC 3339 full-date
 *   string. Interpreted at 00:00 UTC. Must be before or the same as `to`.
 * @param to - Return data up to a specific date. Pass an RFC 3339 full-date
 *   string. Interpreted as 00:00 UTC. Must be after or the same as `from`.
 */
async function getMetricsCheckoutConversion({ from, to }) {
    (0, validation_1.validateDate)("from", from);
    (0, validation_1.validateDate)("to", to);
    const _resp = await (0, client_1.sdkRequest)({
        method: "GET",
        path: `/metrics/checkout-conversion`,
        operationId: "getMetricsCheckoutConversion",
        query: {
            "from": from,
            "to": to,
        },
    });
    return _resp.data;
}

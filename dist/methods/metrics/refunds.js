"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMetricsRefunds = getMetricsRefunds;
const client_1 = require("../../client");
const validation_1 = require("../../validation");
/**
 * Get refund metrics
 *
 * Returns timeseries data for refunds in a given date range. Trends have a daily
 * granularity. The transaction subtotal (base cost minus discounts excluding taxes
 * and fees) of refunded products returned to the customer. This does not include
 * chargebacks. When `to` and `from` are the same, returns an empty timeseries.
 *
 * @param from - Return data from a specific date. Pass an RFC 3339 full-date
 *   string. Interpreted at 00:00 UTC. Must be before or the same as `to`.
 * @param to - Return data up to a specific date. Pass an RFC 3339 full-date
 *   string. Interpreted as 00:00 UTC. Must be after or the same as `from`.
 */
async function getMetricsRefunds({ from, to }) {
    (0, validation_1.validateDate)("from", from);
    (0, validation_1.validateDate)("to", to);
    const _resp = await (0, client_1.sdkRequest)({
        method: "GET",
        path: `/metrics/refunds`,
        operationId: "getMetricsRefunds",
        query: {
            "from": from,
            "to": to,
        },
    });
    return _resp.data;
}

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
exports.listSimulationsEvents = listSimulationsEvents;
exports.getSimulationEvent = getSimulationEvent;
const client_1 = require("../../../../client");
const validation_1 = require("../../../../validation");
/**
 * List events for a simulation run
 *
 * Returns a paginated list of simulations. Use the query parameters to [page
 * through results](https://developer.paddle.com/api-reference/about/pagination).
 *
 * @param simulationId - Paddle ID of the simulation entity to work with.
 * @param simulationRunId - Paddle ID of the simulation run entity to work with.
 * @param id - Return only the IDs specified. Use a comma-separated list to get
 *   multiple entities.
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
 */
async function listSimulationsEvents({ simulationId, simulationRunId, id, after, perPage, orderBy }) {
    if (perPage != null) {
        (0, validation_1.validateRange)("per_page", perPage, { max: 200 });
    }
    const _resp = await (0, client_1.sdkRequest)({
        method: "GET",
        path: `/simulations/${encodeURIComponent(String(simulationId))}/runs/${encodeURIComponent(String(simulationRunId))}/events`,
        operationId: "listSimulationsEvents",
        query: {
            "id": id,
            "after": after,
            "per_page": perPage,
            "order_by": orderBy,
        },
    });
    return _resp.data;
}
/**
 * Get an event for a simulation run
 *
 * Returns a simulation event using its ID.
 *
 * @param simulationId - Paddle ID of the simulation entity to work with.
 * @param simulationRunId - Paddle ID of the simulation run entity to work with.
 * @param simulationEventId - Paddle ID of the simulation event entity to work
 *   with.
 */
async function getSimulationEvent({ simulationId, simulationRunId, simulationEventId }) {
    const _resp = await (0, client_1.sdkRequest)({
        method: "GET",
        path: `/simulations/${encodeURIComponent(String(simulationId))}/runs/${encodeURIComponent(String(simulationRunId))}/events/${encodeURIComponent(String(simulationEventId))}`,
        operationId: "getSimulationEvent",
    });
    return _resp.data;
}
__exportStar(require("./replay"), exports);

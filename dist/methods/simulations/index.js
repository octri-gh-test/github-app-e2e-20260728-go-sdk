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
exports.listSimulations = listSimulations;
exports.createSimulation = createSimulation;
exports.getSimulation = getSimulation;
exports.updateSimulation = updateSimulation;
const client_1 = require("../../client");
const validation_1 = require("../../validation");
/**
 * List simulations
 *
 * Returns a paginated list of simulations. Use the query parameters to [page
 * through results](https://developer.paddle.com/api-reference/about/pagination).
 *
 * @param id - Return only the IDs specified. Use a comma-separated list to get
 *   multiple entities.
 * @param after - Return entities after the specified Paddle ID when working with
 *   paginated endpoints. Used in the `meta.pagination.next` URL in responses for
 *   list operations.
 * @param perPage - Set how many entities are returned per page. Paddle returns
 *   the maximum number of results if a number greater than the maximum is
 *   requested. Check `meta.pagination.per_page` in the response to see how many
 *   were returned. Default: `50`; Maximum: `200`.
 * @param notificationSettingId - Return entities related to the specified
 *   notification destination. Use a comma-separated list to specify multiple
 *   notification destination IDs.
 * @param orderBy - Order returned entities by the specified field and direction
 *   (`[ASC]` or `[DESC]`). For example, `?order_by=id[ASC]`. Valid fields for
 *   ordering: `id`.
 * @param status - Return entities that match the specified status. Use a
 *   comma-separated list to specify multiple status values.
 */
async function listSimulations({ id, after, perPage, notificationSettingId, orderBy, status }) {
    if (perPage != null) {
        (0, validation_1.validateRange)("per_page", perPage, { max: 200 });
    }
    const _resp = await (0, client_1.sdkRequest)({
        method: "GET",
        path: `/simulations`,
        operationId: "listSimulations",
        query: {
            "id": id,
            "after": after,
            "per_page": perPage,
            "notification_setting_id": notificationSettingId,
            "order_by": orderBy,
            "status": status,
        },
    });
    return _resp.data;
}
/**
 * Create a simulation
 *
 * Creates a new simulation for a notification setting (notification destination).
 * simulated webhook payloads with real data. The API key making the request needs
 * read permissions: * For the entities you provided, or the request fails. * For
 * related entities which aren't nested in the entities you provided, or static
 * examples will be used instead. For example, when creating a subscription renewal
 * scenario simulation with an API key that has a `subscription.read` permission
 * but not a `transaction.read` permission, the request succeeds and the
 * subscription data will be used in simulated payloads, but the related
 * transaction data won't be used in payloads and falls back to a static example.
 * If you don't provide a `config.entities` object, simulated webhook payloads are
 * populated with static examples. If successful, your response includes a copy of
 * the new simulation entity.
 */
async function createSimulation(body) {
    const _resp = await (0, client_1.sdkRequest)({
        method: "POST",
        path: `/simulations`,
        operationId: "createSimulation",
        body,
    });
    return _resp.data;
}
/**
 * Get a simulation
 *
 * Returns a simulation using its ID.
 *
 * @param simulationId - Paddle ID of the simulation entity to work with.
 */
async function getSimulation({ simulationId }) {
    const _resp = await (0, client_1.sdkRequest)({
        method: "GET",
        path: `/simulations/${encodeURIComponent(String(simulationId))}`,
        operationId: "getSimulation",
    });
    return _resp.data;
}
/**
 * Update a simulation
 *
 * Updates a simulation using its ID. For scenario simulations, you can optionally
 * include a `config.entities` object in the request body with entity IDs to
 * populate simulated webhook payloads with real data. The API key making the
 * request needs read permissions: * For the entities you provided, or the request
 * fails. * For related entities which aren't nested in the entities you provided,
 * or static examples will be used instead. For example, when updating a
 * subscription renewal scenario simulation with an API key that has a
 * `subscription.read` permission but not a `transaction.read` permission, the
 * request succeeds and the subscription data will be used in simulated payloads,
 * but the related transaction data won't be used in payloads and falls back to a
 * static example. If you don't provide a `config.entities` object, simulated
 * webhook payloads are populated with static examples. If successful, your
 * response includes a copy of the updated simulation entity.
 *
 * @param simulationId - Paddle ID of the simulation entity to work with.
 */
async function updateSimulation({ simulationId, body }) {
    const _resp = await (0, client_1.sdkRequest)({
        method: "PATCH",
        path: `/simulations/${encodeURIComponent(String(simulationId))}`,
        operationId: "updateSimulation",
        body,
    });
    return _resp.data;
}
__exportStar(require("./runs"), exports);

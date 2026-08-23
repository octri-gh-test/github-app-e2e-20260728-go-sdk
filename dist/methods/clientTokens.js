"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listClientTokens = listClientTokens;
exports.createClientToken = createClientToken;
exports.getClientToken = getClientToken;
exports.updateClientToken = updateClientToken;
const client_1 = require("../client");
const validation_1 = require("../validation");
/**
 * List client-side tokens
 *
 * Returns a paginated list of client-side tokens. Use the query parameters to
 * [page through
 * results](https://developer.paddle.com/api-reference/about/pagination).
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
async function listClientTokens({ after, perPage, orderBy, status }) {
    if (perPage != null) {
        (0, validation_1.validateRange)("per_page", perPage, { max: 200 });
    }
    const _resp = await (0, client_1.sdkRequest)({
        method: "GET",
        path: `/client-tokens`,
        operationId: "listClientTokens",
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
 * Create a client-side token
 *
 * Creates a new client-side token. If successful, your response includes a copy of
 * the new client-side token entity.
 *
 * @param name - Short name of this client-side token. Typically unique and
 *   human-identifiable.
 */
async function createClientToken({ name, description }) {
    (0, validation_1.validateLength)("name", name, { min: 1, max: 150 });
    const _resp = await (0, client_1.sdkRequest)({
        method: "POST",
        path: `/client-tokens`,
        operationId: "createClientToken",
        body: {
            name,
            description,
        },
    });
    return _resp.data;
}
/**
 * Get a client-side token
 *
 * Returns a client-side token using its ID.
 *
 * @param clientTokenId - Paddle ID of the client-side token entity.
 */
async function getClientToken({ clientTokenId }) {
    const _resp = await (0, client_1.sdkRequest)({
        method: "GET",
        path: `/client-tokens/${encodeURIComponent(String(clientTokenId))}`,
        operationId: "getClientToken",
    });
    return _resp.data;
}
/**
 * Update a client-side token
 *
 * Updates a client-side token using its ID. You can revoke a client-side token by
 * changing its `status` to `revoked`. Client-side tokens that are revoked can't be
 * updated to `active`. If successful, your response includes a copy of the updated
 * client-side token entity.
 *
 * @param clientTokenId - Paddle ID of the client-side token entity.
 */
async function updateClientToken({ clientTokenId, status }) {
    const _resp = await (0, client_1.sdkRequest)({
        method: "PATCH",
        path: `/client-tokens/${encodeURIComponent(String(clientTokenId))}`,
        operationId: "updateClientToken",
        body: {
            status,
        },
    });
    return _resp.data;
}

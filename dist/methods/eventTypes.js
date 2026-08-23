"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listEventTypes = listEventTypes;
const client_1 = require("../client");
/**
 * List events types
 *
 * Returns a list of event types. The response is not paginated.
 */
async function listEventTypes() {
    const _resp = await (0, client_1.sdkRequest)({
        method: "GET",
        path: `/event-types`,
        operationId: "listEventTypes",
    });
    return _resp.data;
}

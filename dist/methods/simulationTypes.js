"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listSimulationTypes = listSimulationTypes;
const client_1 = require("../client");
/**
 * List simulation types
 *
 * Returns a list of simulation types (events and scenarios) that you can choose
 * from when creating simulations.
 */
async function listSimulationTypes() {
    const _resp = await (0, client_1.sdkRequest)({
        method: "GET",
        path: `/simulation-types`,
        operationId: "listSimulationTypes",
    });
    return _resp.data;
}

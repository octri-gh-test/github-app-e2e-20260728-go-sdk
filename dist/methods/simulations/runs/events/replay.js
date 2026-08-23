"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.replaySimulationRunEvent = replaySimulationRunEvent;
const client_1 = require("../../../../client");
/**
 * Replay an event for a simulation run
 *
 * Attempts to resend a simulation run log using its ID. Paddle creates a new
 * simulation run log entity for the replay, related to the same simulation run. If
 * successful, your response includes the new simulation run log entity.
 *
 * @param simulationId - Paddle ID of the simulation entity to work with.
 * @param simulationRunId - Paddle ID of the simulation run entity to work with.
 * @param simulationEventId - Paddle ID of the simulation event entity to work
 *   with.
 */
async function replaySimulationRunEvent({ simulationId, simulationRunId, simulationEventId }) {
    const _resp = await (0, client_1.sdkRequest)({
        method: "POST",
        path: `/simulations/${encodeURIComponent(String(simulationId))}/runs/${encodeURIComponent(String(simulationRunId))}/events/${encodeURIComponent(String(simulationEventId))}/replay`,
        operationId: "replaySimulationRunEvent",
    });
    return _resp.data;
}

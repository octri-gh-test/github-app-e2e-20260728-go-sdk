import { SimulationEvent } from "../../../../types/simulations-simulation-event";
import { Meta } from "../../../../types/shared";
import { sdkRequest } from "../../../../client";

export interface ReplaySimulationRunEventParams {
  simulationId: string;
  simulationRunId: string;
  simulationEventId: string;
}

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
export async function replaySimulationRunEvent({ simulationId, simulationRunId, simulationEventId }: ReplaySimulationRunEventParams): Promise<{
  /**
   * Represents a simulation event.
   */
  data: SimulationEvent;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  const _resp = await sdkRequest<{
  /**
   * Represents a simulation event.
   */
  data: SimulationEvent;
  /**
   * Information about this response.
   */
  meta: Meta;
}>({
    method: "POST",
    path: `/simulations/${encodeURIComponent(String(simulationId))}/runs/${encodeURIComponent(String(simulationRunId))}/events/${encodeURIComponent(String(simulationEventId))}/replay`,
    operationId: "replaySimulationRunEvent",
  });
  return _resp.data;
}

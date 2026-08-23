import { SimulationEvent } from "../../../../types/simulations-simulation-event";
import { Meta } from "../../../../types/shared";
import type { ClientConfig } from "../../../../client";
import { encodePathSegment, sdkRequest } from "../../../../client";

export interface ReplaySimulationRunEventParams {
  simulationId: string;
  simulationRunId: string;
  simulationEventId: string;
}

/**
 * Replay an event for a simulation run
 *
 * Attempts to resend a simulation run log using its ID. Paddle creates a new simulation run log entity for the replay, related to the same simulation run. If successful, your response includes the new simulation run log entity.
 *
 * @param simulationId - Paddle ID of the simulation entity to work with.
 * @param simulationRunId - Paddle ID of the simulation run entity to work with.
 * @param simulationEventId - Paddle ID of the simulation event entity to work
 *   with.
 */
export async function replaySimulationRunEvent(
  config: ClientConfig,
  { simulationId, simulationRunId, simulationEventId }: ReplaySimulationRunEventParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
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
    path: `/simulations/${encodePathSegment(simulationId)}/runs/${encodePathSegment(simulationRunId)}/events/${encodePathSegment(simulationEventId)}/replay`,
    operationId: "replaySimulationRunEvent",
    responseDecoder: "json",
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export class SimulationsRunsEventsReplayNamespace {
  constructor(private readonly _config: ClientConfig) {}

  /**
   * Replay an event for a simulation run
   *
   * Attempts to resend a simulation run log using its ID. Paddle creates a new simulation run log entity for the replay, related to the same simulation run. If successful, your response includes the new simulation run log entity.
   */
  simulationRunEvent(
    params: ReplaySimulationRunEventParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof replaySimulationRunEvent> {
    return replaySimulationRunEvent(this._config, params, requestOptions);
  }
}

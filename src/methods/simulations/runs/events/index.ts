import { SimulationEvent } from "../../../../types/simulations-simulation-event";
import { Meta, PaginatedMeta } from "../../../../types/shared";
import { sdkRequest } from "../../../../client";
import { validateRange } from "../../../../validation";

export interface ListSimulationsEventsParams {
  simulationId: string;
  simulationRunId: string;
  id?: string[];
  after?: string;
  perPage?: number;
  orderBy?: string;
}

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
export async function listSimulationsEvents({ simulationId, simulationRunId, id, after, perPage, orderBy }: ListSimulationsEventsParams): Promise<{
  data: SimulationEvent[];
  /**
   * Information about this response.
   */
  meta: PaginatedMeta;
}> {
  if (perPage != null) {
    validateRange("per_page", perPage, { max: 200 });
  }

  const _resp = await sdkRequest<{
  data: SimulationEvent[];
  /**
   * Information about this response.
   */
  meta: PaginatedMeta;
}>({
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

export interface GetSimulationEventParams {
  simulationId: string;
  simulationRunId: string;
  simulationEventId: string;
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
export async function getSimulationEvent({ simulationId, simulationRunId, simulationEventId }: GetSimulationEventParams): Promise<{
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
    method: "GET",
    path: `/simulations/${encodeURIComponent(String(simulationId))}/runs/${encodeURIComponent(String(simulationRunId))}/events/${encodeURIComponent(String(simulationEventId))}`,
    operationId: "getSimulationEvent",
  });
  return _resp.data;
}

export * from "./replay";
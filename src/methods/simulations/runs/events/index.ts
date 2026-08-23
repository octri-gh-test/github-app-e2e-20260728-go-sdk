import { SimulationEvent } from "../../../../types/simulations-simulation-event";
import { Meta, PaginatedMeta } from "../../../../types/shared";
import type { ClientConfig } from "../../../../client";
import { encodePathSegment, queryValue, sdkRequest, serializeHeaders } from "../../../../client";
import { validateRange } from "../../../../validation";

export interface ListSimulationsEventsParams {
  simulationId: string;
  simulationRunId: string;
  id?: string[];
  after?: string;
  perPage?: number;
  orderBy?: string;
  skipCount?: string;
}

/**
 * List events for a simulation run
 *
 * Returns a paginated list of simulations. Use the query parameters to [page through results](https://developer.paddle.com/api-reference/about/pagination).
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
 * @param skipCount - Set to `true` to skip the count query on list operations.
 *   When set, `meta.pagination.estimated_total` returns `-1` instead of an exact
 *   count.
 */
export async function listSimulationsEvents(
  config: ClientConfig,
  {
    simulationId,
    simulationRunId,
    id,
    after,
    perPage,
    orderBy,
    skipCount,
  }: ListSimulationsEventsParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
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
    path: `/simulations/${encodePathSegment(simulationId)}/runs/${encodePathSegment(simulationRunId)}/events`,
    operationId: "listSimulationsEvents",
    responseDecoder: "json",
    query: {
      id: queryValue(id, "form", false),
      after: queryValue(after, "form", false),
      per_page: queryValue(perPage, "form", false),
      order_by: queryValue(orderBy, "form", false),
    },
    headers: serializeHeaders({ "Skip-Count": skipCount }),
    config,
    signal: requestOptions?.signal,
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
export async function getSimulationEvent(
  config: ClientConfig,
  { simulationId, simulationRunId, simulationEventId }: GetSimulationEventParams,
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
    method: "GET",
    path: `/simulations/${encodePathSegment(simulationId)}/runs/${encodePathSegment(simulationRunId)}/events/${encodePathSegment(simulationEventId)}`,
    operationId: "getSimulationEvent",
    responseDecoder: "json",
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export * from "./replay";
import { SimulationsRunsEventsReplayNamespace } from "./replay";

export class SimulationsRunsEventsNamespace {
  readonly replay: SimulationsRunsEventsReplayNamespace;

  constructor(private readonly _config: ClientConfig) {
    this.replay = new SimulationsRunsEventsReplayNamespace(this._config);
  }

  /**
   * List events for a simulation run
   *
   * Returns a paginated list of simulations. Use the query parameters to [page through results](https://developer.paddle.com/api-reference/about/pagination).
   */
  listSimulations(
    params: ListSimulationsEventsParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof listSimulationsEvents> {
    return listSimulationsEvents(this._config, params, requestOptions);
  }
  /**
   * Get an event for a simulation run
   *
   * Returns a simulation event using its ID.
   */
  getSimulation(
    params: GetSimulationEventParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof getSimulationEvent> {
    return getSimulationEvent(this._config, params, requestOptions);
  }
}

import { SimulationsRunIncludeEnum } from "../../../types/simulations";
import { SimulationRun, SimulationRunIncludes } from "../../../types/simulations-simulation-run";
import { Meta, PaginatedMeta } from "../../../types/shared";
import type { ClientConfig } from "../../../client";
import { encodePathSegment, queryValue, sdkRequest, serializeHeaders } from "../../../client";
import { validateRange } from "../../../validation";

export interface ListSimulationRunsParams {
  simulationId: string;
  id?: string[];
  after?: string;
  perPage?: number;
  include?: SimulationsRunIncludeEnum[];
  orderBy?: string;
  skipCount?: string;
}

/**
 * List runs for a simulation
 *
 * Returns a paginated list of simulation runs. Use the query parameters to [page through results](https://developer.paddle.com/api-reference/about/pagination). Use the `include` parameter to [include related entities](https://developer.paddle.com/api-reference/about/include-entities) in the response.
 *
 * @param simulationId - Paddle ID of the simulation entity to work with.
 * @param id - Return only the IDs specified. Use a comma-separated list to get
 *   multiple entities.
 * @param after - Return entities after the specified Paddle ID when working with
 *   paginated endpoints. Used in the `meta.pagination.next` URL in responses for
 *   list operations.
 * @param perPage - Set how many entities are returned per page. Paddle returns
 *   the maximum number of results if a number greater than the maximum is
 *   requested. Check `meta.pagination.per_page` in the response to see how many
 *   were returned. Default: `50`; Maximum: `200`.
 * @param include - Include related entities in the response.
 * @param orderBy - Order returned entities by the specified field and direction
 *   (`[ASC]` or `[DESC]`). For example, `?order_by=id[ASC]`. Valid fields for
 *   ordering: `id`.
 * @param skipCount - Set to `true` to skip the count query on list operations.
 *   When set, `meta.pagination.estimated_total` returns `-1` instead of an exact
 *   count.
 */
export async function listSimulationRuns(
  config: ClientConfig,
  { simulationId, id, after, perPage, include, orderBy, skipCount }: ListSimulationRunsParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  data: SimulationRunIncludes[];
  /**
   * Information about this response.
   */
  meta: PaginatedMeta;
}> {
  if (perPage != null) {
    validateRange("per_page", perPage, { max: 200 });
  }

  const _resp = await sdkRequest<{
    data: SimulationRunIncludes[];
    /**
     * Information about this response.
     */
    meta: PaginatedMeta;
  }>({
    method: "GET",
    path: `/simulations/${encodePathSegment(simulationId)}/runs`,
    operationId: "listSimulationRuns",
    responseDecoder: "json",
    query: {
      id: queryValue(id, "form", false),
      after: queryValue(after, "form", false),
      per_page: queryValue(perPage, "form", false),
      include: queryValue(include, "form", false),
      order_by: queryValue(orderBy, "form", false),
    },
    headers: serializeHeaders({ "Skip-Count": skipCount }),
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export interface CreateSimulationRunParams {
  simulationId: string;
}

/**
 * Create a run for a simulation
 *
 * Creates a new simulation run for a simulation. If successful, your response includes a copy of the new simulation run entity.
 *
 * @param simulationId - Paddle ID of the simulation entity to work with.
 */
export async function createSimulationRun(
  config: ClientConfig,
  { simulationId }: CreateSimulationRunParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  /**
   * Represents a simulation run entity.
   */
  data: SimulationRun;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  const _resp = await sdkRequest<{
    /**
     * Represents a simulation run entity.
     */
    data: SimulationRun;
    /**
     * Information about this response.
     */
    meta: Meta;
  }>({
    method: "POST",
    path: `/simulations/${encodePathSegment(simulationId)}/runs`,
    operationId: "createSimulationRun",
    responseDecoder: "json",
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export interface GetSimulationRunParams {
  simulationId: string;
  simulationRunId: string;
  include?: SimulationsRunIncludeEnum[];
}

/**
 * Get a run for a simulation
 *
 * Returns a simulation run using its ID. Use the `include` parameter to include related entities in the response.
 *
 * @param simulationId - Paddle ID of the simulation entity to work with.
 * @param simulationRunId - Paddle ID of the simulation run entity to work with.
 * @param include - Include related entities in the response.
 */
export async function getSimulationRun(
  config: ClientConfig,
  { simulationId, simulationRunId, include }: GetSimulationRunParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  /**
   * Represents a simulation run entity.
   */
  data: SimulationRunIncludes;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  const _resp = await sdkRequest<{
    /**
     * Represents a simulation run entity.
     */
    data: SimulationRunIncludes;
    /**
     * Information about this response.
     */
    meta: Meta;
  }>({
    method: "GET",
    path: `/simulations/${encodePathSegment(simulationId)}/runs/${encodePathSegment(simulationRunId)}`,
    operationId: "getSimulationRun",
    responseDecoder: "json",
    query: {
      include: queryValue(include, "form", false),
    },
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export * from "./events";
import { SimulationsRunsEventsNamespace } from "./events";

export class SimulationsRunsNamespace {
  readonly events: SimulationsRunsEventsNamespace;

  constructor(private readonly _config: ClientConfig) {
    this.events = new SimulationsRunsEventsNamespace(this._config);
  }

  /**
   * List runs for a simulation
   *
   * Returns a paginated list of simulation runs. Use the query parameters to [page through results](https://developer.paddle.com/api-reference/about/pagination). Use the `include` parameter to [include related entities](https://developer.paddle.com/api-reference/about/include-entities) in the response.
   */
  listSimulation(
    params: ListSimulationRunsParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof listSimulationRuns> {
    return listSimulationRuns(this._config, params, requestOptions);
  }
  /**
   * Create a run for a simulation
   *
   * Creates a new simulation run for a simulation. If successful, your response includes a copy of the new simulation run entity.
   */
  createSimulation(
    params: CreateSimulationRunParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof createSimulationRun> {
    return createSimulationRun(this._config, params, requestOptions);
  }
  /**
   * Get a run for a simulation
   *
   * Returns a simulation run using its ID. Use the `include` parameter to include related entities in the response.
   */
  getSimulation(
    params: GetSimulationRunParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof getSimulationRun> {
    return getSimulationRun(this._config, params, requestOptions);
  }
}

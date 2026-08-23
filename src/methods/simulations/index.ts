import { StatusQuery } from "../../types/shared-status";
import { Simulation, SimulationCreate, SimulationUpdate } from "../../types/simulations-simulation";
import { Meta, PaginatedMeta } from "../../types/shared";
import { sdkRequest } from "../../client";
import { validateRange } from "../../validation";

export interface ListSimulationsParams {
  id?: string[];
  after?: string;
  perPage?: number;
  notificationSettingId?: string[];
  orderBy?: string;
  status?: StatusQuery[];
}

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
export async function listSimulations({ id, after, perPage, notificationSettingId, orderBy, status }: ListSimulationsParams): Promise<{
  data: Simulation[];
  /**
   * Information about this response.
   */
  meta: PaginatedMeta;
}> {
  if (perPage != null) {
    validateRange("per_page", perPage, { max: 200 });
  }

  const _resp = await sdkRequest<{
  data: Simulation[];
  /**
   * Information about this response.
   */
  meta: PaginatedMeta;
}>({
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
export async function createSimulation(body: SimulationCreate): Promise<{
  /**
   * Represents a simulation entity.
   */
  data: Simulation;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  const _resp = await sdkRequest<{
  /**
   * Represents a simulation entity.
   */
  data: Simulation;
  /**
   * Information about this response.
   */
  meta: Meta;
}>({
    method: "POST",
    path: `/simulations`,
    operationId: "createSimulation",
    body,
  });
  return _resp.data;
}

export interface GetSimulationParams {
  simulationId: string;
}

/**
 * Get a simulation
 *
 * Returns a simulation using its ID.
 *
 * @param simulationId - Paddle ID of the simulation entity to work with.
 */
export async function getSimulation({ simulationId }: GetSimulationParams): Promise<{
  /**
   * Represents a simulation entity.
   */
  data: Simulation;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  const _resp = await sdkRequest<{
  /**
   * Represents a simulation entity.
   */
  data: Simulation;
  /**
   * Information about this response.
   */
  meta: Meta;
}>({
    method: "GET",
    path: `/simulations/${encodeURIComponent(String(simulationId))}`,
    operationId: "getSimulation",
  });
  return _resp.data;
}

export interface UpdateSimulationParams {
  simulationId: string;
  body: SimulationUpdate;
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
export async function updateSimulation({ simulationId, body }: UpdateSimulationParams): Promise<{
  /**
   * Represents a simulation entity.
   */
  data: Simulation;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  const _resp = await sdkRequest<{
  /**
   * Represents a simulation entity.
   */
  data: Simulation;
  /**
   * Information about this response.
   */
  meta: Meta;
}>({
    method: "PATCH",
    path: `/simulations/${encodeURIComponent(String(simulationId))}`,
    operationId: "updateSimulation",
    body,
  });
  return _resp.data;
}

export * from "./runs";
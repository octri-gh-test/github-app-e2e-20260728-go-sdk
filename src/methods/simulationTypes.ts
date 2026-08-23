import { SimulationType } from "../types/simulation-types";
import { Meta } from "../types/shared";
import type { ClientConfig } from "../client";
import { sdkRequest } from "../client";

/**
 * List simulation types
 *
 * Returns a list of simulation types (events and scenarios) that you can choose from when creating simulations.
 */
export async function listSimulationTypes(
  config: ClientConfig,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  data: SimulationType[];
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  const _resp = await sdkRequest<{
    data: SimulationType[];
    /**
     * Information about this response.
     */
    meta: Meta;
  }>({
    method: "GET",
    path: `/simulation-types`,
    operationId: "listSimulationTypes",
    responseDecoder: "json",
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export class SimulationTypesNamespace {
  constructor(private readonly _config: ClientConfig) {}

  /**
   * List simulation types
   *
   * Returns a list of simulation types (events and scenarios) that you can choose from when creating simulations.
   */
  list(requestOptions?: { signal?: AbortSignal }): ReturnType<typeof listSimulationTypes> {
    return listSimulationTypes(this._config, requestOptions);
  }
}

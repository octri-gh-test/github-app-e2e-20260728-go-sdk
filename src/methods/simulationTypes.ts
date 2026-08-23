import { SimulationType } from "../types/simulation-types";
import { Meta } from "../types/shared";
import { sdkRequest } from "../client";

/**
 * List simulation types
 *
 * Returns a list of simulation types (events and scenarios) that you can choose
 * from when creating simulations.
 */
export async function listSimulationTypes(): Promise<{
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
  });
  return _resp.data;
}

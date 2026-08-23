import { SimulationsRunIncludeEnum } from "../../../types/simulations";
import { SimulationRun, SimulationRunIncludes } from "../../../types/simulations-simulation-run";
import { Meta, PaginatedMeta } from "../../../types/shared";
export interface ListSimulationRunsParams {
    simulationId: string;
    id?: string[];
    after?: string;
    perPage?: number;
    include?: SimulationsRunIncludeEnum[];
    orderBy?: string;
}
/**
 * List runs for a simulation
 *
 * Returns a paginated list of simulation runs. Use the query parameters to [page
 * through results](https://developer.paddle.com/api-reference/about/pagination).
 * Use the `include` parameter to [include related
 * entities](https://developer.paddle.com/api-reference/about/include-entities) in
 * the response.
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
 */
export declare function listSimulationRuns({ simulationId, id, after, perPage, include, orderBy }: ListSimulationRunsParams): Promise<{
    data: SimulationRunIncludes[];
    /**
     * Information about this response.
     */
    meta: PaginatedMeta;
}>;
export interface CreateSimulationRunParams {
    simulationId: string;
}
/**
 * Create a run for a simulation
 *
 * Creates a new simulation run for a simulation. If successful, your response
 * includes a copy of the new simulation run entity.
 *
 * @param simulationId - Paddle ID of the simulation entity to work with.
 */
export declare function createSimulationRun({ simulationId }: CreateSimulationRunParams): Promise<{
    /**
     * Represents a simulation run entity.
     */
    data: SimulationRun;
    /**
     * Information about this response.
     */
    meta: Meta;
}>;
export interface GetSimulationRunParams {
    simulationId: string;
    simulationRunId: string;
    include?: SimulationsRunIncludeEnum[];
}
/**
 * Get a run for a simulation
 *
 * Returns a simulation run using its ID. Use the `include` parameter to include
 * related entities in the response.
 *
 * @param simulationId - Paddle ID of the simulation entity to work with.
 * @param simulationRunId - Paddle ID of the simulation run entity to work with.
 * @param include - Include related entities in the response.
 */
export declare function getSimulationRun({ simulationId, simulationRunId, include }: GetSimulationRunParams): Promise<{
    /**
     * Represents a simulation run entity.
     */
    data: SimulationRunIncludes;
    /**
     * Information about this response.
     */
    meta: Meta;
}>;
export * from "./events";

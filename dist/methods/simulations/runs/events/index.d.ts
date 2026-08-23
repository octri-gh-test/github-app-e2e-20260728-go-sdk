import { SimulationEvent } from "../../../../types/simulations-simulation-event";
import { Meta, PaginatedMeta } from "../../../../types/shared";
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
export declare function listSimulationsEvents({ simulationId, simulationRunId, id, after, perPage, orderBy }: ListSimulationsEventsParams): Promise<{
    data: SimulationEvent[];
    /**
     * Information about this response.
     */
    meta: PaginatedMeta;
}>;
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
export declare function getSimulationEvent({ simulationId, simulationRunId, simulationEventId }: GetSimulationEventParams): Promise<{
    /**
     * Represents a simulation event.
     */
    data: SimulationEvent;
    /**
     * Information about this response.
     */
    meta: Meta;
}>;
export * from "./replay";

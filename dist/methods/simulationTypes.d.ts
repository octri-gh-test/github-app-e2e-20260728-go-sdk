import { SimulationType } from "../types/simulation-types";
import { Meta } from "../types/shared";
/**
 * List simulation types
 *
 * Returns a list of simulation types (events and scenarios) that you can choose
 * from when creating simulations.
 */
export declare function listSimulationTypes(): Promise<{
    data: SimulationType[];
    /**
     * Information about this response.
     */
    meta: Meta;
}>;

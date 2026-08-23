import type { EventTypeName } from "./shared-event";
export type SimulationKind = "single_event" | "scenario";
/**
 * Represents a simulation type.
 */
export interface SimulationType {
    /**
     * Type of simulation sent by Paddle. Single event simulations are in the format `entity.event_type`; scenario simulations are in `snake_case`.
     */
    name: string;
    /**
     * Descriptive label for this simulation type. Typically gives more context about a scenario. Single event simulations are in the format `entity.event_type`.
     */
    label: string;
    /**
     * Short description of this simulation type.
     */
    description: string;
    /**
     * Group for this simulation type. Typically the entity that this event relates to.
     */
    group: string;
    /**
     * Type of simulation.
     */
    type: SimulationKind;
    /**
     * List of events that will be sent for this simulation type.
     */
    events: EventTypeName[];
}

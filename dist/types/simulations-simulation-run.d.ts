import type { CreatedAt, UpdatedAt } from "./shared";
import type { EventTypeName } from "./shared-event";
import type { SimulationEvent } from "./simulations-simulation-event";
import type { SimulationScenarioEventsType } from "./simulations-simulation-scenario";
export type SimulationRun = SimulationRunSingleEventModel | SimulationRunScenarioModel;
export type SimulationRunId = string;
export type SimulationRunIncludes = SimulationRunSingleEventIncludesModel | SimulationRunScenarioIncludesModel;
/**
 * Scenario simulations play all events sent for a subscription lifecycle event.
 */
export interface SimulationRunScenarioIncludesModel {
    id: SimulationRunId;
    /**
     * Status of this simulation run.
     */
    status: SimulationRunStatus;
    createdAt: CreatedAt;
    updatedAt: UpdatedAt;
    /**
     * Scenario for this simulation. Scenario simulations play all events sent for a subscription lifecycle event.
     */
    type: SimulationScenarioEventsType;
    /**
     * Events associated with this simulation run. Paddle creates a list of events for each simulation runs. Returned when the
     * `include` parameter is used with the `events` value.
     */
    events?: SimulationEvent[];
}
/**
 * Scenario simulations play all events sent for a subscription lifecycle event.
 */
export interface SimulationRunScenarioModel {
    id: SimulationRunId;
    /**
     * Status of this simulation run.
     */
    status: SimulationRunStatus;
    createdAt: CreatedAt;
    updatedAt: UpdatedAt;
    /**
     * Scenario for this simulation. Scenario simulations play all events sent for a subscription lifecycle event.
     */
    type: SimulationScenarioEventsType;
}
/**
 * Single event simulations play a single event.
 */
export interface SimulationRunSingleEventIncludesModel {
    id: SimulationRunId;
    /**
     * Status of this simulation run.
     */
    status: SimulationRunStatus;
    createdAt: CreatedAt;
    updatedAt: UpdatedAt;
    /**
     * Single event sent for this simulation, in the format `entity.event_type`.
     */
    type: EventTypeName;
    /**
     * Events associated with this simulation run. Paddle creates a list of events for each simulation runs. Returned when the
     * `include` parameter is used with the `events` value.
     */
    events?: SimulationEvent[];
}
/**
 * Single event simulations play a single event.
 */
export interface SimulationRunSingleEventModel {
    id: SimulationRunId;
    /**
     * Status of this simulation run.
     */
    status: SimulationRunStatus;
    createdAt: CreatedAt;
    updatedAt: UpdatedAt;
    /**
     * Single event sent for this simulation, in the format `entity.event_type`.
     */
    type: EventTypeName;
}
export type SimulationRunStatus = "pending" | "completed" | "canceled";

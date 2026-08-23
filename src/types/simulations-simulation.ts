import type {
  SimulationScenarioEventsCreate,
  SimulationScenarioEventsModel,
  SimulationScenarioEventsUpdate,
} from "./simulations-simulation-scenario";

import type {
  SimulationStandardEventsCreate,
  SimulationStandardEventsModel,
  SimulationStandardEventsUpdate,
} from "./simulations-simulation-standard";

export type Simulation = SimulationStandardEventsModel | SimulationScenarioEventsModel;

export type SimulationCreate = SimulationStandardEventsCreate | SimulationScenarioEventsCreate;

export type SimulationId = string;

/**
 * Simulation payload. A JSON object that matches the schema for an event type.
 */
export type SimulationPayload = Record<string, unknown>;

export type SimulationUpdate = SimulationStandardEventsUpdate | SimulationScenarioEventsUpdate;

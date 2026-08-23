import type { CreatedAt, NotificationSettingId, Timestamp, UpdatedAt } from "./shared";
import type { Status } from "./shared-status";
import type { SimulationId } from "./simulations-simulation";
import type { SimulationConfigSubscriptionCancellation, SimulationConfigSubscriptionCancellationCreate, SimulationConfigSubscriptionCreation, SimulationConfigSubscriptionCreationCreate, SimulationConfigSubscriptionPause, SimulationConfigSubscriptionPauseCreate, SimulationConfigSubscriptionRenewal, SimulationConfigSubscriptionRenewalCreate, SimulationConfigSubscriptionResume, SimulationConfigSubscriptionResumeCreate } from "./simulations-simulation-config-subscription";
/**
 * Configuration for this scenario simulation. Determines which granular flow is simulated and what entities are used to populate webhook payloads with.
 */
export interface SimulationScenarioConfig {
    subscriptionCancellation: SimulationConfigSubscriptionCancellation | null;
    subscriptionCreation: SimulationConfigSubscriptionCreation | null;
    subscriptionPause: SimulationConfigSubscriptionPause | null;
    subscriptionRenewal: SimulationConfigSubscriptionRenewal | null;
    subscriptionResume: SimulationConfigSubscriptionResume | null;
}
export type SimulationScenarioCreateConfig = SimulationConfigSubscriptionCancellationCreate | SimulationConfigSubscriptionCreationCreate | SimulationConfigSubscriptionPauseCreate | SimulationConfigSubscriptionRenewalCreate | SimulationConfigSubscriptionResumeCreate;
/**
 * Represents a simulation entity for a scenario when creating.
 */
export interface SimulationScenarioEventsCreate {
    /**
     * Paddle ID of the notification setting where this simulation is sent, prefixed with `ntfset_`.
     */
    notificationSettingId: NotificationSettingId;
    /**
     * Name of this simulation.
     */
    name: string;
    /**
     * Scenario for this simulation. Scenario simulations play all events sent for a subscription lifecycle event.
     */
    type: SimulationScenarioEventsType;
    /**
     * Configuration for this scenario simulation. Use to simulate more granular flows and populate payloads with your own entity data. If omitted, Paddle simulates the default scenario flow and populates payloads with demo examples.
     */
    config?: SimulationScenarioCreateConfig;
}
/**
 * Scenario simulations play all events sent for a subscription lifecycle event.
 */
export interface SimulationScenarioEventsModel {
    /**
     * Unique Paddle ID for this simulation, prefixed with `ntfsim_`.
     */
    id: SimulationId;
    status: Status;
    /**
     * Paddle ID of the notification setting where this simulation is sent, prefixed with `ntfset_`.
     */
    notificationSettingId: NotificationSettingId;
    /**
     * Name of this simulation.
     */
    name: string;
    /**
     * Scenario for this simulation. Scenario simulations play all events sent for a subscription lifecycle event.
     */
    type: SimulationScenarioEventsType;
    /**
     * Simulation payload. `null` for scenarios.
     */
    payload: null;
    /**
     * Configuration for this scenario simulation. Determines which granular flow is simulated and what entities are used to populate webhook payloads with.
     */
    config: SimulationScenarioConfig | null;
    /**
     * RFC 3339 datetime string of when this simulation was last run. `null` until run. Set automatically by Paddle.
     */
    lastRunAt: Timestamp | null;
    /**
     * RFC 3339 datetime string of when this entity was created. Set automatically by Paddle.
     */
    createdAt: CreatedAt;
    /**
     * RFC 3339 datetime string of when this entity was updated. Set automatically by Paddle.
     */
    updatedAt: UpdatedAt;
}
export type SimulationScenarioEventsType = "subscription_creation" | "subscription_renewal" | "subscription_pause" | "subscription_resume" | "subscription_cancellation";
/**
 * Represents a simulation entity for a scenario when updating.
 */
export interface SimulationScenarioEventsUpdate {
    /**
     * Paddle ID of the notification setting where this simulation is sent, prefixed with `ntfset_`.
     */
    notificationSettingId?: NotificationSettingId;
    /**
     * Name of this simulation.
     */
    name?: string;
    /**
     * Whether this entity can be used in Paddle.
     */
    status?: Status;
    /**
     * Scenario for this simulation. Scenario simulations play all events sent for a subscription lifecycle event.
     */
    type?: SimulationScenarioEventsType;
    /**
     * Configuration for this scenario simulation. Use to simulate more granular flows and populate payloads with your own entity data. If omitted, Paddle simulates the default scenario flow and populates payloads with demo examples.
     */
    config?: SimulationScenarioCreateConfig;
}

import type { CreatedAt, NotificationSettingId, Timestamp, UpdatedAt } from "./shared";
import type { EventTypeName } from "./shared-event";
import type { Status } from "./shared-status";
import type { SimulationId, SimulationPayload } from "./simulations-simulation";
/**
 * Represents a simulation entity for a single event when creating.
 */
export interface SimulationStandardEventsCreate {
    /**
     * Paddle ID of the notification setting where this simulation is sent, prefixed with `ntfset_`.
     */
    notificationSettingId: NotificationSettingId;
    /**
     * Name of this simulation.
     */
    name: string;
    /**
     * Single event sent for this simulation, in the format `entity.event_type`.
     */
    type: EventTypeName;
    /**
     * Simulation payload. Pass a JSON object that matches the schema for an event type to simulate a custom payload. If omitted, Paddle populates with a demo example.
     */
    payload?: SimulationPayload | null;
}
/**
 * Single event simulations play a single event.
 */
export interface SimulationStandardEventsModel {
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
     * Single event sent for this simulation, in the format `entity.event_type`.
     */
    type: EventTypeName;
    /**
     * Simulation payload.
     */
    payload: SimulationPayload | null;
    /**
     * Configuration for scenario simulations. `null` for single events.
     */
    config: null;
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
/**
 * Represents a simulation entity for a single event when updating.
 */
export interface SimulationStandardEventsUpdate {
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
     * Single event sent for this simulation, in the format `entity.event_type`.
     */
    type?: EventTypeName;
    /**
     * Simulation payload. Pass a JSON object that matches the schema for an event type to simulate a custom payload. Set to `null` to clear and populate with a demo example.
     */
    payload?: SimulationPayload | null;
}

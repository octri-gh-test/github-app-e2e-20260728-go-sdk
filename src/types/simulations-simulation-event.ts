import type { CreatedAt, UpdatedAt } from "./shared";

import type { EventTypeName } from "./shared-event";

import type { SimulationPayload } from "./simulations-simulation";

/**
 * Represents a simulation event.
 */
export interface SimulationEvent {
  /**
   * Required API value serialized in the `id` wire field.
   */
  id: SimulationEventId;
  /**
   * Required API value serialized in the `status` wire field.
   */
  status: SimulationEventStatus;
  /**
   * Required API value serialized in the `event_type` wire field.
   */
  eventType: EventTypeName;
  /**
   * Simulation payload. Pass a JSON object that matches the schema for an event type to simulate a custom payload. If omitted, Paddle populates with a demo example.
   */
  payload: SimulationPayload;
  /**
   * Information about the request. Sent by Paddle as part of the simulation.
   */
  request: SimulationEventRequest | null;
  /**
   * Information about the response. Sent by the responding server for the notification setting.
   */
  response: SimulationEventResponse | null;
  /**
   * Required API value serialized in the `created_at` wire field.
   */
  createdAt: CreatedAt;
  /**
   * Required API value serialized in the `updated_at` wire field.
   */
  updatedAt: UpdatedAt;
}

export type SimulationEventId = string;

/**
 * Information about the request. Sent by Paddle as part of the simulation.
 */
export interface SimulationEventRequest {
  /**
   * Request body sent by Paddle.
   */
  body: string;
}

/**
 * Information about the response. Sent by the responding server for the notification setting.
 */
export interface SimulationEventResponse {
  /**
   * Response body sent by the responding server. May be empty for success responses.
   */
  body: string;
  /**
   * HTTP status code sent by the responding server.
   */
  statusCode: number;
}

export type SimulationEventStatus = "pending" | "success" | "failed" | "aborted" | (string & {});

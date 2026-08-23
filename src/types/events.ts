import type { Timestamp } from "./shared";

import type { EventData, EventId, EventTypeName } from "./shared-event";

/**
 * Represents an event entity.
 */
export interface Event {
  /**
   * Required API value serialized in the `event_id` wire field.
   */
  eventId: EventId;
  /**
   * Required API value serialized in the `event_type` wire field.
   */
  eventType: EventTypeName;
  /**
   * RFC 3339 datetime string of when this event occurred.
   */
  occurredAt: Timestamp;
  /**
   * New or changed entity.
   */
  data: EventData;
}

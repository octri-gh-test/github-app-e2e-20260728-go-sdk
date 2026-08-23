import type { NotificationSettingId, Timestamp } from "./shared";

import type { EventData, EventId, EventTypeName } from "./shared-event";

/**
 * Represents a notification entity.
 */
export interface Notification {
  /**
   * Required API value serialized in the `id` wire field.
   */
  id: NotificationId;
  /**
   * Required API value serialized in the `type` wire field.
   */
  type: EventTypeName;
  /**
   * Required API value serialized in the `status` wire field.
   */
  status: NotificationStatus;
  /**
   * Notification payload. Includes the new or changed event.
   */
  payload: NotificationPayload;
  /**
   * RFC 3339 datetime string of when this notification occurred.
   */
  occurredAt: Timestamp;
  /**
   * RFC 3339 datetime string of when this notification was delivered. `null` if not yet delivered successfully.
   */
  deliveredAt: Timestamp | null;
  /**
   * RFC 3339 datetime string of when this notification was replayed. `null` if not replayed.
   */
  replayedAt: Timestamp | null;
  /**
   * Required API value serialized in the `origin` wire field.
   */
  origin: NotificationOrigin;
  /**
   * RFC 3339 datetime string of when this notification was last attempted.
   */
  lastAttemptAt: Timestamp | null;
  /**
   * RFC 3339 datetime string of when this notification is scheduled to be retried.
   */
  retryAt: Timestamp | null;
  /**
   * How many times delivery of this notification has been attempted. Automatically incremented by Paddle after an attempt.
   */
  timesAttempted: number;
  /**
   * Required API value serialized in the `notification_setting_id` wire field.
   */
  notificationSettingId: NotificationSettingId;
}

export type NotificationId = string;

/**
 * Represents a notification log entity.
 */
export interface NotificationLog {
  /**
   * Required API value serialized in the `id` wire field.
   */
  id: NotificationLogId;
  /**
   * HTTP code sent by the responding server.
   */
  responseCode: number;
  /**
   * Content-Type sent by the responding server.
   */
  responseContentType: string | null;
  /**
   * Response body sent by the responding server. Typically empty for success responses.
   */
  responseBody: string;
  /**
   * RFC 3339 datetime string of when Paddle attempted to deliver the related notification.
   */
  attemptedAt: Timestamp;
}

export type NotificationLogId = string;

export type NotificationOrigin = "event" | "replay" | (string & {});

/**
 * Notification payload. Includes the new or changed event.
 */
export interface NotificationPayload {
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
  /**
   * Unique Paddle ID for this notification, prefixed with `ntf_`.
   */
  notificationId?: NotificationId;
}

/**
 * Represents a notification replay entity.
 */
export interface NotificationReplay {
  /**
   * Unique Paddle ID for this notification, prefixed with `ntf_`.
   */
  notificationId: NotificationId;
}

export type NotificationStatus =
  | "not_attempted"
  | "needs_retry"
  | "delivered"
  | "failed"
  | (string & {});

export type NotificationStatusQueryEnum =
  | "delivered"
  | "failed"
  | "needs_retry"
  | "not_attempted"
  | (string & {});

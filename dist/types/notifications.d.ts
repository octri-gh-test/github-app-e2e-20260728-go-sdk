import type { NotificationSettingId, Timestamp } from "./shared";
import type { EventData, EventId, EventTypeName } from "./shared-event";
/**
 * Represents a notification entity.
 */
export interface Notification {
    id: NotificationId;
    type: EventTypeName;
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
    notificationSettingId: NotificationSettingId;
}
export type NotificationId = string;
/**
 * Represents a notification log entity.
 */
export interface NotificationLog {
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
export type NotificationOrigin = "event" | "replay";
/**
 * Notification payload. Includes the new or changed event.
 */
export interface NotificationPayload {
    eventId: EventId;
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
export type NotificationStatus = "not_attempted" | "needs_retry" | "delivered" | "failed";
export type NotificationStatusQueryEnum = "delivered" | "failed" | "needs_retry" | "not_attempted";

import type { NotificationSettingId } from "./shared";
import type { EventType, EventTypeName } from "./shared-event";
/**
 * Represents a notification destination.
 */
export interface NotificationSetting {
    id: NotificationSettingId;
    /**
     * Short description for this notification destination. Shown in the Paddle dashboard.
     */
    description: string;
    /**
     * Where notifications should be sent for this destination.
     */
    type: NotificationSettingType;
    /**
     * Webhook endpoint URL or email address.
     */
    destination: string;
    /**
     * Whether Paddle should try to deliver events to this notification destination.
     */
    active: boolean;
    /**
     * API version that returned objects for events should conform to. Must be a valid version of the Paddle API. Can't be a version older than your account default.
     */
    apiVersion: number;
    /**
     * Whether potentially sensitive fields should be sent to this notification destination.
     */
    includeSensitiveFields: boolean;
    /**
     * Subscribed events for this notification destination.
     */
    subscribedEvents: EventType[];
    /**
     * Webhook destination secret key, prefixed with `pdl_ntfset_`. Used for signature verification.
     */
    endpointSecretKey: string;
    /**
     * Whether Paddle should deliver real platform events, simulation events or both to this notification destination.
     */
    trafficSource: NotificationSettingTrafficSource;
}
/**
 * Represents a notification destination when creating notification destinations.
 */
export interface NotificationSettingCreate {
    id?: NotificationSettingId;
    /**
     * Short description for this notification destination. Shown in the Paddle Dashboard.
     */
    description: string;
    /**
     * Where notifications should be sent for this destination.
     */
    type: NotificationSettingType;
    /**
     * Webhook endpoint URL or email address.
     */
    destination: string;
    /**
     * Whether Paddle should try to deliver events to this notification destination.
     */
    active?: boolean;
    /**
     * API version that returned objects for events should conform to. Must be a valid version of the Paddle API. Can't be a version older than your account default. If omitted, defaults to your account default version.
     */
    apiVersion?: number;
    /**
     * Whether potentially sensitive fields should be sent to this notification destination. If omitted, defaults to `false`.
     */
    includeSensitiveFields?: boolean;
    /**
     * Subscribed events for this notification destination. When creating or updating a notification destination, pass an array of event type names only. Paddle returns the complete event type object.
     */
    subscribedEvents: EventTypeName[];
    /**
     * Webhook destination secret key, prefixed with `pdl_ntfset_`. Used for signature verification.
     */
    endpointSecretKey?: string;
    /**
     * Whether Paddle should deliver real platform events, simulation events or both to this notification destination. If omitted, defaults to `platform`.
     */
    trafficSource?: NotificationSettingTrafficSource;
}
export type NotificationSettingTrafficSource = "platform" | "simulation" | "all";
export type NotificationSettingType = "email" | "url";
/**
 * Represents a notification destination when updating notification destinations.
 */
export interface NotificationSettingUpdate {
    /**
     * Short description for this notification destination. Shown in the Paddle Dashboard.
     */
    description?: string;
    /**
     * Webhook endpoint URL or email address.
     */
    destination?: string;
    /**
     * Whether Paddle should try to deliver events to this notification destination.
     */
    active?: boolean;
    /**
     * API version that returned objects for events should conform to. Must be a valid version of the Paddle API. Can't be a version older than your account default. Defaults to your account default if omitted.
     */
    apiVersion?: number;
    /**
     * Whether potentially sensitive fields should be sent to this notification destination.
     */
    includeSensitiveFields?: boolean;
    /**
     * Subscribed events for this notification destination. When creating or updating a notification destination, pass an array of event type names only. Paddle returns the complete event type object.
     */
    subscribedEvents?: EventTypeName[];
    /**
     * Whether Paddle should deliver real platform events, simulation events or both to this notification destination.
     */
    trafficSource?: NotificationSettingTrafficSource;
}

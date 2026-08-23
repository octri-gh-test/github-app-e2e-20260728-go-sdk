import { NotificationSetting, NotificationSettingCreate, NotificationSettingTrafficSource, NotificationSettingUpdate } from "../types/notification-settings";
import { Meta, PaginatedMeta } from "../types/shared";
export interface ListNotificationSettingsParams {
    after?: string;
    perPage?: number;
    orderBy?: string;
    active?: boolean;
    trafficSource?: NotificationSettingTrafficSource;
}
/**
 * List notification settings
 *
 * Returns a paginated list of notification settings (notification destinations).
 *
 * @param after - Return entities after the specified Paddle ID when working with
 *   paginated endpoints. Used in the `meta.pagination.next` URL in responses for
 *   list operations.
 * @param perPage - Set how many entities are returned per page. Paddle returns
 *   the maximum number of results if a number greater than the maximum is
 *   requested. Check `meta.pagination.per_page` in the response to see how many
 *   were returned. Default: `200`; Maximum: `200`.
 * @param orderBy - Order returned entities by the specified field and direction
 *   (`[ASC]` or `[DESC]`). For example, `?order_by=id[ASC]`. Valid fields for
 *   ordering: `id`.
 * @param active - Determine whether returned entities are active (`true`) or not
 *   (`false`).
 * @param trafficSource - Return entities that match the specified traffic
 *   source.
 */
export declare function listNotificationSettings({ after, perPage, orderBy, active, trafficSource }: ListNotificationSettingsParams): Promise<{
    data: NotificationSetting[];
    /**
     * Information about this response.
     */
    meta: PaginatedMeta;
}>;
export type CreateNotificationSettingParams = NotificationSettingCreate & {};
/**
 * Create a notification setting
 *
 * Creates a new notification setting (notification destination). Pass an array of
 * event type names to `subscribed_events` to say which events you'd like to
 * subscribe to. Paddle responds with the full event type object for each event
 * type. If successful, your response includes a copy of the new notification
 * setting entity. Use the returned `endpoint_secret_key` for webhook signature
 * verification.
 *
 * @param description - Short description for this notification destination.
 *   Shown in the Paddle Dashboard.
 * @param type_ - Where notifications should be sent for this destination.
 * @param destination - Webhook endpoint URL or email address.
 * @param subscribedEvents - Subscribed events for this notification destination.
 *   When creating or updating a notification destination, pass an array of event
 *   type names only. Paddle returns the complete event type object.
 * @param active - Whether Paddle should try to deliver events to this
 *   notification destination.
 * @param apiVersion - API version that returned objects for events should
 *   conform to. Must be a valid version of the Paddle API. Can't be a version
 *   older than your account default. If omitted, defaults to your account default
 *   version.
 * @param includeSensitiveFields - Whether potentially sensitive fields should be
 *   sent to this notification destination. If omitted, defaults to `false`.
 * @param endpointSecretKey - Webhook destination secret key, prefixed with
 *   `pdl_ntfset_`. Used for signature verification.
 * @param trafficSource - Whether Paddle should deliver real platform events,
 *   simulation events or both to this notification destination. If omitted,
 *   defaults to `platform`.
 */
export declare function createNotificationSetting({ description, type: type_, destination, subscribedEvents, id, active, apiVersion, includeSensitiveFields, endpointSecretKey, trafficSource }: CreateNotificationSettingParams): Promise<{
    /**
     * Represents a notification destination.
     */
    data: NotificationSetting;
    /**
     * Information about this response.
     */
    meta: Meta;
}>;
export interface GetNotificationSettingParams {
    notificationSettingId: string;
}
/**
 * Get a notification setting
 *
 * Returns a notification setting (notification destination) using its ID.
 *
 * @param notificationSettingId - Paddle ID of the notification setting entity
 *   (notification destination) to work with.
 */
export declare function getNotificationSetting({ notificationSettingId }: GetNotificationSettingParams): Promise<{
    /**
     * Represents a notification destination.
     */
    data: NotificationSetting;
    /**
     * Information about this response.
     */
    meta: Meta;
}>;
export type UpdateNotificationSettingParams = NotificationSettingUpdate & {
    notificationSettingId: string;
};
/**
 * Update a notification setting
 *
 * Updates a notification setting (notification destination) using its ID. When
 * updating subscribed events, send the complete list of event types that you'd
 * like to subscribe to — including existing event types. If you omit event types,
 * they're removed from the notification setting. You only need to pass an event
 * type name. Paddle responds with the full event type object for each event type.
 * If successful, your response includes a copy of the updated notification setting
 * entity.
 *
 * @param notificationSettingId - Paddle ID of the notification setting entity
 *   (notification destination) to work with.
 * @param description - Short description for this notification destination.
 *   Shown in the Paddle Dashboard.
 * @param destination - Webhook endpoint URL or email address.
 * @param active - Whether Paddle should try to deliver events to this
 *   notification destination.
 * @param apiVersion - API version that returned objects for events should
 *   conform to. Must be a valid version of the Paddle API. Can't be a version
 *   older than your account default. Defaults to your account default if omitted.
 * @param includeSensitiveFields - Whether potentially sensitive fields should be
 *   sent to this notification destination.
 * @param subscribedEvents - Subscribed events for this notification destination.
 *   When creating or updating a notification destination, pass an array of event
 *   type names only. Paddle returns the complete event type object.
 * @param trafficSource - Whether Paddle should deliver real platform events,
 *   simulation events or both to this notification destination.
 */
export declare function updateNotificationSetting({ notificationSettingId, description, destination, active, apiVersion, includeSensitiveFields, subscribedEvents, trafficSource }: UpdateNotificationSettingParams): Promise<{
    /**
     * Represents a notification destination.
     */
    data: NotificationSetting;
    /**
     * Information about this response.
     */
    meta: Meta;
}>;
export interface DeleteNotificationSettingParams {
    notificationSettingId: string;
}
/**
 * Delete a notification setting
 *
 * Deletes a notification setting (notification destination) using its ID. When you
 * delete a notification setting, it's permanently removed from your account.
 * Paddle stops sending events to your destination, and you'll lose access to all
 * the logs for this notification setting. There's no way to recover a deleted
 * notification setting. Deactivate a notification setting using the update
 * notification setting operation if you'll need access to the logs or want to
 * reactivate later on.
 *
 * @param notificationSettingId - Paddle ID of the notification setting entity
 *   (notification destination) to work with.
 */
export declare function deleteNotificationSetting({ notificationSettingId }: DeleteNotificationSettingParams): Promise<any>;

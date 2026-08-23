import {
  NotificationSetting,
  NotificationSettingCreate,
  NotificationSettingTrafficSource,
  NotificationSettingUpdate,
} from "../types/notification-settings";
import { Meta, PaginatedMeta } from "../types/shared";
import type { ClientConfig } from "../client";
import { encodePathSegment, queryValue, sdkRequest, serializeHeaders } from "../client";
import { validateLength, validatePattern, validateRange } from "../validation";

export interface ListNotificationSettingsParams {
  after?: string;
  perPage?: number;
  orderBy?: string;
  active?: boolean;
  trafficSource?: NotificationSettingTrafficSource;
  skipCount?: string;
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
 * @param skipCount - Set to `true` to skip the count query on list operations.
 *   When set, `meta.pagination.estimated_total` returns `-1` instead of an exact
 *   count.
 */
export async function listNotificationSettings(
  config: ClientConfig,
  { after, perPage, orderBy, active, trafficSource, skipCount }: ListNotificationSettingsParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  data: NotificationSetting[];
  /**
   * Information about this response.
   */
  meta: PaginatedMeta;
}> {
  if (perPage != null) {
    validateRange("per_page", perPage, { max: 200 });
  }

  const _resp = await sdkRequest<{
    data: NotificationSetting[];
    /**
     * Information about this response.
     */
    meta: PaginatedMeta;
  }>({
    method: "GET",
    path: `/notification-settings`,
    operationId: "listNotificationSettings",
    responseDecoder: "json",
    query: {
      after: queryValue(after, "form", false),
      per_page: queryValue(perPage, "form", false),
      order_by: queryValue(orderBy, "form", false),
      active: queryValue(active, "form", false),
      traffic_source: queryValue(trafficSource, "form", false),
    },
    headers: serializeHeaders({ "Skip-Count": skipCount }),
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export type CreateNotificationSettingParams = NotificationSettingCreate;

/**
 * Create a notification setting
 *
 * Creates a new notification setting (notification destination). Pass an array of event type names to `subscribed_events` to say which events you'd like to subscribe to. Paddle responds with the full event type object for each event type. If successful, your response includes a copy of the new notification setting entity. Use the returned `endpoint_secret_key` for webhook signature verification.
 *
 * @param description - Short description for this notification destination.
 *   Shown in the Paddle Dashboard.
 * @param type_ - Where notifications should be sent for this destination.
 * @param destination - Webhook endpoint URL or email address.
 * @param subscribedEvents - Subscribed events for this notification destination.
 *   When creating or updating a notification destination, pass an array of event
 *   type names only. Paddle returns the complete event type object.
 * @param id - Optional API value serialized in the `id` wire field.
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
export async function createNotificationSetting(
  config: ClientConfig,
  {
    description,
    type: type_,
    destination,
    subscribedEvents,
    id,
    active,
    apiVersion,
    includeSensitiveFields,
    endpointSecretKey,
    trafficSource,
  }: CreateNotificationSettingParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  /**
   * Represents a notification destination.
   */
  data: NotificationSetting;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  validateLength("description", description, { min: 1, max: 500 });

  validateLength("destination", destination, { min: 1, max: 2048 });

  if (apiVersion != null) {
    validateRange("api_version", apiVersion, { min: 1 });
  }

  if (endpointSecretKey != null) {
    validatePattern(
      "endpoint_secret_key",
      endpointSecretKey,
      "^pdl_ntfset_[a-zA-Z0-9]{26}_[a-zA-Z0-9]{32}$",
    );
  }

  const _resp = await sdkRequest<{
    /**
     * Represents a notification destination.
     */
    data: NotificationSetting;
    /**
     * Information about this response.
     */
    meta: Meta;
  }>({
    method: "POST",
    path: `/notification-settings`,
    operationId: "createNotificationSetting",
    responseDecoder: "json",
    body: {
      description,
      ["type"]: type_,
      destination,
      subscribed_events: subscribedEvents,
      id,
      active,
      api_version: apiVersion,
      include_sensitive_fields: includeSensitiveFields,
      endpoint_secret_key: endpointSecretKey,
      traffic_source: trafficSource,
    },
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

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
export async function getNotificationSetting(
  config: ClientConfig,
  { notificationSettingId }: GetNotificationSettingParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  /**
   * Represents a notification destination.
   */
  data: NotificationSetting;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  const _resp = await sdkRequest<{
    /**
     * Represents a notification destination.
     */
    data: NotificationSetting;
    /**
     * Information about this response.
     */
    meta: Meta;
  }>({
    method: "GET",
    path: `/notification-settings/${encodePathSegment(notificationSettingId)}`,
    operationId: "getNotificationSetting",
    responseDecoder: "json",
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export type UpdateNotificationSettingParams = NotificationSettingUpdate & {
  notificationSettingId: string;
};

/**
 * Update a notification setting
 *
 * Updates a notification setting (notification destination) using its ID. When updating subscribed events, send the complete list of event types that you'd like to subscribe to — including existing event types. If you omit event types, they're removed from the notification setting. You only need to pass an event type name. Paddle responds with the full event type object for each event type. If successful, your response includes a copy of the updated notification setting entity.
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
export async function updateNotificationSetting(
  config: ClientConfig,
  {
    notificationSettingId,
    description,
    destination,
    active,
    apiVersion,
    includeSensitiveFields,
    subscribedEvents,
    trafficSource,
  }: UpdateNotificationSettingParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  /**
   * Represents a notification destination.
   */
  data: NotificationSetting;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  if (description != null) {
    validateLength("description", description, { min: 1, max: 500 });
  }

  if (destination != null) {
    validateLength("destination", destination, { min: 1, max: 2048 });
  }

  if (apiVersion != null) {
    validateRange("api_version", apiVersion, { min: 1 });
  }

  const _resp = await sdkRequest<{
    /**
     * Represents a notification destination.
     */
    data: NotificationSetting;
    /**
     * Information about this response.
     */
    meta: Meta;
  }>({
    method: "PATCH",
    path: `/notification-settings/${encodePathSegment(notificationSettingId)}`,
    operationId: "updateNotificationSetting",
    responseDecoder: "json",
    body: {
      description,
      destination,
      active,
      api_version: apiVersion,
      include_sensitive_fields: includeSensitiveFields,
      subscribed_events: subscribedEvents,
      traffic_source: trafficSource,
    },
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export interface DeleteNotificationSettingParams {
  notificationSettingId: string;
}

/**
 * Delete a notification setting
 *
 * Deletes a notification setting (notification destination) using its ID. When you delete a notification setting, it's permanently removed from your account. Paddle stops sending events to your destination, and you'll lose access to all the logs for this notification setting. There's no way to recover a deleted notification setting. Deactivate a notification setting using the update notification setting operation if you'll need access to the logs or want to reactivate later on.
 *
 * @param notificationSettingId - Paddle ID of the notification setting entity
 *   (notification destination) to work with.
 */
export async function deleteNotificationSetting(
  config: ClientConfig,
  { notificationSettingId }: DeleteNotificationSettingParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<void> {
  const _resp = await sdkRequest<void>({
    method: "DELETE",
    path: `/notification-settings/${encodePathSegment(notificationSettingId)}`,
    operationId: "deleteNotificationSetting",
    responseDecoder: "empty",
    config,
    signal: requestOptions?.signal,
  });
  void _resp.data;
  return;
}

export class NotificationSettingsNamespace {
  constructor(private readonly _config: ClientConfig) {}

  /**
   * List notification settings
   *
   * Returns a paginated list of notification settings (notification destinations).
   */
  list(
    params: ListNotificationSettingsParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof listNotificationSettings> {
    return listNotificationSettings(this._config, params, requestOptions);
  }
  /**
   * Create a notification setting
   *
   * Creates a new notification setting (notification destination). Pass an array of event type names to `subscribed_events` to say which events you'd like to subscribe to. Paddle responds with the full event type object for each event type. If successful, your response includes a copy of the new notification setting entity. Use the returned `endpoint_secret_key` for webhook signature verification.
   */
  create(
    params: CreateNotificationSettingParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof createNotificationSetting> {
    return createNotificationSetting(this._config, params, requestOptions);
  }
  /**
   * Get a notification setting
   *
   * Returns a notification setting (notification destination) using its ID.
   */
  get(
    params: GetNotificationSettingParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof getNotificationSetting> {
    return getNotificationSetting(this._config, params, requestOptions);
  }
  /**
   * Update a notification setting
   *
   * Updates a notification setting (notification destination) using its ID. When updating subscribed events, send the complete list of event types that you'd like to subscribe to — including existing event types. If you omit event types, they're removed from the notification setting. You only need to pass an event type name. Paddle responds with the full event type object for each event type. If successful, your response includes a copy of the updated notification setting entity.
   */
  update(
    params: UpdateNotificationSettingParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof updateNotificationSetting> {
    return updateNotificationSetting(this._config, params, requestOptions);
  }
  /**
   * Delete a notification setting
   *
   * Deletes a notification setting (notification destination) using its ID. When you delete a notification setting, it's permanently removed from your account. Paddle stops sending events to your destination, and you'll lose access to all the logs for this notification setting. There's no way to recover a deleted notification setting. Deactivate a notification setting using the update notification setting operation if you'll need access to the logs or want to reactivate later on.
   */
  delete(
    params: DeleteNotificationSettingParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof deleteNotificationSetting> {
    return deleteNotificationSetting(this._config, params, requestOptions);
  }
}

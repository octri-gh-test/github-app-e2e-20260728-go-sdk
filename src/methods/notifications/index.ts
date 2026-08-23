import { Notification, NotificationStatusQueryEnum } from "../../types/notifications";
import { Meta, PaginatedMeta } from "../../types/shared";
import type { ClientConfig } from "../../client";
import { encodePathSegment, queryValue, sdkRequest, serializeHeaders } from "../../client";
import { validateLength, validateRange } from "../../validation";

export interface ListNotificationsParams {
  after?: string;
  perPage?: number;
  notificationSettingId?: string[];
  orderBy?: string;
  search?: string;
  status?: NotificationStatusQueryEnum[];
  filter?: string;
  to?: string;
  from?: string;
  skipCount?: string;
}

/**
 * List notifications
 *
 * Returns a paginated list of notifications created in the last 90 days. Use the query parameters to page through results. Notifications older than 90 days aren't retained.
 *
 * @param after - Return entities after the specified Paddle ID when working with
 *   paginated endpoints. Used in the `meta.pagination.next` URL in responses for
 *   list operations.
 * @param perPage - Set how many entities are returned per page. Paddle returns
 *   the maximum number of results if a number greater than the maximum is
 *   requested. Check `meta.pagination.per_page` in the response to see how many
 *   were returned. Default: `50`; Maximum: `200`.
 * @param notificationSettingId - Return entities related to the specified
 *   notification destination. Use a comma-separated list to specify multiple
 *   notification destination IDs.
 * @param orderBy - Order returned entities by the specified field and direction
 *   (`[ASC]` or `[DESC]`). For example, `?order_by=id[ASC]`. Valid fields for
 *   ordering: `id`.
 * @param search - Return entities that match a search query. Searches `id` and
 *   `type` fields.
 * @param status - Return entities that match the specified status. Use a
 *   comma-separated list to specify multiple status values.
 * @param filter - Return entities that contain the Paddle ID specified. Pass a
 *   transaction, customer, or subscription ID.
 * @param to - Return entities up to a specific time. Pass an RFC 3339 datetime
 *   string.
 * @param from - Return entities from a specific time. Pass an RFC 3339 datetime
 *   string.
 * @param skipCount - Set to `true` to skip the count query on list operations.
 *   When set, `meta.pagination.estimated_total` returns `-1` instead of an exact
 *   count.
 */
export async function listNotifications(
  config: ClientConfig,
  {
    after,
    perPage,
    notificationSettingId,
    orderBy,
    search,
    status,
    filter,
    to,
    from,
    skipCount,
  }: ListNotificationsParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  data: Notification[];
  /**
   * Information about this response.
   */
  meta: PaginatedMeta;
}> {
  if (perPage != null) {
    validateRange("per_page", perPage, { max: 200 });
  }

  if (search != null) {
    validateLength("search", search, { max: 100 });
  }

  const _resp = await sdkRequest<{
    data: Notification[];
    /**
     * Information about this response.
     */
    meta: PaginatedMeta;
  }>({
    method: "GET",
    path: `/notifications`,
    operationId: "listNotifications",
    responseDecoder: "json",
    query: {
      after: queryValue(after, "form", false),
      per_page: queryValue(perPage, "form", false),
      notification_setting_id: queryValue(notificationSettingId, "form", false),
      order_by: queryValue(orderBy, "form", false),
      search: queryValue(search, "form", false),
      status: queryValue(status, "form", false),
      filter: queryValue(filter, "form", false),
      to: queryValue(to, "form", false),
      from: queryValue(from, "form", false),
    },
    headers: serializeHeaders({ "Skip-Count": skipCount }),
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export interface GetNotificationParams {
  notificationId: string;
}

/**
 * Get a notification
 *
 * Returns a notification using its ID. Notifications older than 90 days aren't retained. If you try to get a notification that's no longer retained, Paddle returns an error.
 *
 * @param notificationId - Paddle ID of the notification entity to work with.
 */
export async function getNotification(
  config: ClientConfig,
  { notificationId }: GetNotificationParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  /**
   * Represents a notification entity.
   */
  data: Notification;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  const _resp = await sdkRequest<{
    /**
     * Represents a notification entity.
     */
    data: Notification;
    /**
     * Information about this response.
     */
    meta: Meta;
  }>({
    method: "GET",
    path: `/notifications/${encodePathSegment(notificationId)}`,
    operationId: "getNotification",
    responseDecoder: "json",
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export * from "./logs";
export * from "./replay";
import { NotificationsLogsNamespace } from "./logs";
import { NotificationsReplayNamespace } from "./replay";

export class NotificationsNamespace {
  readonly logs: NotificationsLogsNamespace;
  readonly replay: NotificationsReplayNamespace;

  constructor(private readonly _config: ClientConfig) {
    this.logs = new NotificationsLogsNamespace(this._config);
    this.replay = new NotificationsReplayNamespace(this._config);
  }

  /**
   * List notifications
   *
   * Returns a paginated list of notifications created in the last 90 days. Use the query parameters to page through results. Notifications older than 90 days aren't retained.
   */
  list(
    params: ListNotificationsParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof listNotifications> {
    return listNotifications(this._config, params, requestOptions);
  }
  /**
   * Get a notification
   *
   * Returns a notification using its ID. Notifications older than 90 days aren't retained. If you try to get a notification that's no longer retained, Paddle returns an error.
   */
  get(
    params: GetNotificationParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof getNotification> {
    return getNotification(this._config, params, requestOptions);
  }
}

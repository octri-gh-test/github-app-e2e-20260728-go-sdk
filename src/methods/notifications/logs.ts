import { NotificationLog } from "../../types/notifications";
import { PaginatedMeta } from "../../types/shared";
import type { ClientConfig } from "../../client";
import { encodePathSegment, queryValue, sdkRequest, serializeHeaders } from "../../client";
import { validateRange } from "../../validation";

export interface ListNotificationLogsParams {
  notificationId: string;
  after?: string;
  perPage?: number;
  skipCount?: string;
}

/**
 * List logs for a notification
 *
 * Returns a paginated list of notification logs for a notification. A log includes information about delivery attempts, including failures. Notifications older than 90 days aren't retained. If you try to list logs for a notification that's no longer retained, Paddle returns an error.
 *
 * @param notificationId - Paddle ID of the notification entity to work with.
 * @param after - Return entities after the specified Paddle ID when working with
 *   paginated endpoints. Used in the `meta.pagination.next` URL in responses for
 *   list operations.
 * @param perPage - Set how many entities are returned per page. Paddle returns
 *   the maximum number of results if a number greater than the maximum is
 *   requested. Check `meta.pagination.per_page` in the response to see how many
 *   were returned. Default: `50`; Maximum: `200`.
 * @param skipCount - Set to `true` to skip the count query on list operations.
 *   When set, `meta.pagination.estimated_total` returns `-1` instead of an exact
 *   count.
 */
export async function listNotificationLogs(
  config: ClientConfig,
  { notificationId, after, perPage, skipCount }: ListNotificationLogsParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  data: NotificationLog[];
  /**
   * Information about this response.
   */
  meta: PaginatedMeta;
}> {
  if (perPage != null) {
    validateRange("per_page", perPage, { max: 200 });
  }

  const _resp = await sdkRequest<{
    data: NotificationLog[];
    /**
     * Information about this response.
     */
    meta: PaginatedMeta;
  }>({
    method: "GET",
    path: `/notifications/${encodePathSegment(notificationId)}/logs`,
    operationId: "listNotificationLogs",
    responseDecoder: "json",
    query: {
      after: queryValue(after, "form", false),
      per_page: queryValue(perPage, "form", false),
    },
    headers: serializeHeaders({ "Skip-Count": skipCount }),
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export class NotificationsLogsNamespace {
  constructor(private readonly _config: ClientConfig) {}

  /**
   * List logs for a notification
   *
   * Returns a paginated list of notification logs for a notification. A log includes information about delivery attempts, including failures. Notifications older than 90 days aren't retained. If you try to list logs for a notification that's no longer retained, Paddle returns an error.
   */
  listNotification(
    params: ListNotificationLogsParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof listNotificationLogs> {
    return listNotificationLogs(this._config, params, requestOptions);
  }
}

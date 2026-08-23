import { NotificationReplay } from "../../types/notifications";
import { Meta } from "../../types/shared";
import type { ClientConfig } from "../../client";
import { encodePathSegment, sdkRequest } from "../../client";

export interface ReplayNotificationParams {
  notificationId: string;
}

/**
 * Replay a notification
 *
 * Attempts to resend a `delivered` or `failed` notification using its ID. Paddle creates a new notification entity for the replay, related to the same `event_id`. Your response includes the new `notification_id` of the created notification. Notifications older than 90 days aren't retained. If you try to replay a notification that's no longer retained, Paddle returns an error. Only notifications with the `origin` of `event` can be replayed. You can't replay a notification created for a replay.
 *
 * @param notificationId - Paddle ID of the notification entity to work with.
 */
export async function replayNotification(
  config: ClientConfig,
  { notificationId }: ReplayNotificationParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  /**
   * Represents a notification replay entity.
   */
  data: NotificationReplay;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  const _resp = await sdkRequest<{
    /**
     * Represents a notification replay entity.
     */
    data: NotificationReplay;
    /**
     * Information about this response.
     */
    meta: Meta;
  }>({
    method: "POST",
    path: `/notifications/${encodePathSegment(notificationId)}/replay`,
    operationId: "replayNotification",
    responseDecoder: "json",
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export class NotificationsReplayNamespace {
  constructor(private readonly _config: ClientConfig) {}

  /**
   * Replay a notification
   *
   * Attempts to resend a `delivered` or `failed` notification using its ID. Paddle creates a new notification entity for the replay, related to the same `event_id`. Your response includes the new `notification_id` of the created notification. Notifications older than 90 days aren't retained. If you try to replay a notification that's no longer retained, Paddle returns an error. Only notifications with the `origin` of `event` can be replayed. You can't replay a notification created for a replay.
   */
  notification(
    params: ReplayNotificationParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof replayNotification> {
    return replayNotification(this._config, params, requestOptions);
  }
}

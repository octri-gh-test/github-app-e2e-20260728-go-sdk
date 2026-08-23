import { NotificationReplay } from "../../types/notifications";
import { Meta } from "../../types/shared";
export interface ReplayNotificationParams {
    notificationId: string;
}
/**
 * Replay a notification
 *
 * Attempts to resend a `delivered` or `failed` notification using its ID. Paddle
 * creates a new notification entity for the replay, related to the same
 * `event_id`. Your response includes the new `notification_id` of the created
 * notification. Notifications older than 90 days aren't retained. If you try to
 * replay a notification that's no longer retained, Paddle returns an error. Only
 * notifications with the `origin` of `event` can be replayed. You can't replay a
 * notification created for a replay.
 *
 * @param notificationId - Paddle ID of the notification entity to work with.
 */
export declare function replayNotification({ notificationId }: ReplayNotificationParams): Promise<{
    /**
     * Represents a notification replay entity.
     */
    data: NotificationReplay;
    /**
     * Information about this response.
     */
    meta: Meta;
}>;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listNotificationLogs = listNotificationLogs;
const client_1 = require("../../client");
const validation_1 = require("../../validation");
/**
 * List logs for a notification
 *
 * Returns a paginated list of notification logs for a notification. A log includes
 * information about delivery attempts, including failures. Notifications older
 * than 90 days aren't retained. If you try to list logs for a notification that's
 * no longer retained, Paddle returns an error.
 *
 * @param notificationId - Paddle ID of the notification entity to work with.
 * @param after - Return entities after the specified Paddle ID when working with
 *   paginated endpoints. Used in the `meta.pagination.next` URL in responses for
 *   list operations.
 * @param perPage - Set how many entities are returned per page. Paddle returns
 *   the maximum number of results if a number greater than the maximum is
 *   requested. Check `meta.pagination.per_page` in the response to see how many
 *   were returned. Default: `50`; Maximum: `200`.
 */
async function listNotificationLogs({ notificationId, after, perPage }) {
    if (perPage != null) {
        (0, validation_1.validateRange)("per_page", perPage, { max: 200 });
    }
    const _resp = await (0, client_1.sdkRequest)({
        method: "GET",
        path: `/notifications/${encodeURIComponent(String(notificationId))}/logs`,
        operationId: "listNotificationLogs",
        query: {
            "after": after,
            "per_page": perPage,
        },
    });
    return _resp.data;
}

"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.listNotifications = listNotifications;
exports.getNotification = getNotification;
const client_1 = require("../../client");
const validation_1 = require("../../validation");
/**
 * List notifications
 *
 * Returns a paginated list of notifications created in the last 90 days. Use the
 * query parameters to page through results. Notifications older than 90 days
 * aren't retained.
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
 */
async function listNotifications({ after, perPage, notificationSettingId, orderBy, search, status, filter, to, from }) {
    if (perPage != null) {
        (0, validation_1.validateRange)("per_page", perPage, { max: 200 });
    }
    if (search != null) {
        (0, validation_1.validateLength)("search", search, { max: 100 });
    }
    const _resp = await (0, client_1.sdkRequest)({
        method: "GET",
        path: `/notifications`,
        operationId: "listNotifications",
        query: {
            "after": after,
            "per_page": perPage,
            "notification_setting_id": notificationSettingId,
            "order_by": orderBy,
            "search": search,
            "status": status,
            "filter": filter,
            "to": to,
            "from": from,
        },
    });
    return _resp.data;
}
/**
 * Get a notification
 *
 * Returns a notification using its ID. Notifications older than 90 days aren't
 * retained. If you try to get a notification that's no longer retained, Paddle
 * returns an error.
 *
 * @param notificationId - Paddle ID of the notification entity to work with.
 */
async function getNotification({ notificationId }) {
    const _resp = await (0, client_1.sdkRequest)({
        method: "GET",
        path: `/notifications/${encodeURIComponent(String(notificationId))}`,
        operationId: "getNotification",
    });
    return _resp.data;
}
__exportStar(require("./logs"), exports);
__exportStar(require("./replay"), exports);

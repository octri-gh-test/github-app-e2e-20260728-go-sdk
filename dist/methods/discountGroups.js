"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listDiscountGroups = listDiscountGroups;
exports.createDiscountGroup = createDiscountGroup;
exports.getDiscountGroup = getDiscountGroup;
exports.updateDiscountGroup = updateDiscountGroup;
const client_1 = require("../client");
const validation_1 = require("../validation");
/**
 * List discount groups
 *
 * Returns a paginated list of discount groups. Use the query parameters to page
 * through results.
 *
 * @param id - Return only the IDs specified. Use a comma-separated list to get
 *   multiple entities.
 * @param after - Return entities after the specified Paddle ID when working with
 *   paginated endpoints. Used in the `meta.pagination.next` URL in responses for
 *   list operations.
 * @param perPage - Set how many entities are returned per page. Paddle returns
 *   the maximum number of results if a number greater than the maximum is
 *   requested. Check `meta.pagination.per_page` in the response to see how many
 *   were returned. Default: `50`; Maximum: `200`.
 * @param orderBy - Order returned entities by the specified field and direction
 *   (`[ASC]` or `[DESC]`). For example, `?order_by=id[ASC]`. Valid fields for
 *   ordering: `created_at` and `id`.
 */
async function listDiscountGroups({ id, after, perPage, orderBy }) {
    if (perPage != null) {
        (0, validation_1.validateRange)("per_page", perPage, { max: 200 });
    }
    const _resp = await (0, client_1.sdkRequest)({
        method: "GET",
        path: `/discount-groups`,
        operationId: "listDiscountGroups",
        query: {
            "id": id,
            "after": after,
            "per_page": perPage,
            "order_by": orderBy,
        },
    });
    return _resp.data;
}
/**
 * Create a discount group
 *
 * Creates a new discount group. If successful, your response includes a copy of
 * the new discount group entity.
 *
 * @param name - Name of this discount group, typically something short and
 *   memorable for categorization. Not shown to customers.
 */
async function createDiscountGroup({ name }) {
    (0, validation_1.validateLength)("name", name, { min: 1, max: 500 });
    const _resp = await (0, client_1.sdkRequest)({
        method: "POST",
        path: `/discount-groups`,
        operationId: "createDiscountGroup",
        body: {
            name,
        },
    });
    return _resp.data;
}
/**
 * Get a discount group
 *
 * Returns a discount group using its ID.
 *
 * @param discountGroupId - Paddle ID of the discount group entity to work with.
 */
async function getDiscountGroup({ discountGroupId }) {
    (0, validation_1.validatePattern)("discount_group_id", discountGroupId, "^dsg_[a-z\\d]{26}$");
    const _resp = await (0, client_1.sdkRequest)({
        method: "GET",
        path: `/discount-groups/${encodeURIComponent(String(discountGroupId))}`,
        operationId: "getDiscountGroup",
    });
    return _resp.data;
}
/**
 * Update a discount group
 *
 * Updates a discount group using its ID. If successful, your response includes a
 * copy of the updated discount group entity.
 *
 * @param discountGroupId - Paddle ID of the discount group entity to work with.
 * @param status - Whether this entity can be used in Paddle.
 * @param name - Name of this discount group, typically something short and
 *   memorable for categorization. Not shown to customers.
 */
async function updateDiscountGroup({ discountGroupId, status, name }) {
    (0, validation_1.validatePattern)("discount_group_id", discountGroupId, "^dsg_[a-z\\d]{26}$");
    if (status != null) {
        (0, validation_1.validateEnum)("status", status, ["active", "archived"]);
    }
    if (name != null) {
        (0, validation_1.validateLength)("name", name, { min: 1, max: 500 });
    }
    const _resp = await (0, client_1.sdkRequest)({
        method: "PATCH",
        path: `/discount-groups/${encodeURIComponent(String(discountGroupId))}`,
        operationId: "updateDiscountGroup",
        body: {
            status,
            name,
        },
    });
    return _resp.data;
}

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
exports.listCustomers = listCustomers;
exports.createCustomer = createCustomer;
exports.getCustomer = getCustomer;
exports.updateCustomer = updateCustomer;
const client_1 = require("../../client");
const validation_1 = require("../../validation");
/**
 * List customers
 *
 * Returns a paginated list of customers. Use the query parameters to page through
 * results. By default, Paddle returns customers that are `active`. Use the
 * `status` query parameter to return customers that are archived.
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
 * @param email - Return entities that exactly match the specified email address.
 *   Use a comma-separated list to specify multiple email addresses. Recommended
 *   for precise matching of email addresses.
 * @param orderBy - Order returned entities by the specified field and direction
 *   (`[ASC]` or `[DESC]`). For example, `?order_by=id[ASC]`. Valid fields for
 *   ordering: `id`.
 * @param status - Return entities that match the specified status. Use a
 *   comma-separated list to specify multiple status values.
 * @param search - Return entities that match a search query. Searches `id`,
 *   `name`, and `email` fields. Use the `email` query parameter for precise
 *   matching of email addresses.
 */
async function listCustomers({ id, after, perPage, email, orderBy, status, search }) {
    if (perPage != null) {
        (0, validation_1.validateRange)("per_page", perPage, { max: 200 });
    }
    if (email != null) {
        (0, validation_1.validateItems)("email", email, { max: 100 });
    }
    if (search != null) {
        (0, validation_1.validateLength)("search", search, { max: 100 });
    }
    const _resp = await (0, client_1.sdkRequest)({
        method: "GET",
        path: `/customers`,
        operationId: "listCustomers",
        query: {
            "id": id,
            "after": after,
            "per_page": perPage,
            "email": email,
            "order_by": orderBy,
            "status": status,
            "search": search,
        },
    });
    return _resp.data;
}
/**
 * Create a customer
 *
 * Creates a new customer. If successful, your response includes a copy of the new
 * customer entity.
 *
 * @param email - Email address for this customer.
 * @param name - Full name of this customer. Required when creating transactions
 *   where `collection_mode` is `manual` (invoices).
 * @param marketingConsent - Whether this customer opted into marketing from you.
 *   `false` unless customers check the marketing consent box when using Paddle
 *   Checkout. Set automatically by Paddle.
 * @param customData - Your own structured key-value data.
 * @param locale - Valid IETF BCP 47 short form locale tag. If omitted, defaults
 *   to `en`.
 * @param importMeta - Import information for this entity. `null` if this entity
 *   is not imported.
 */
async function createCustomer({ email, id, name, marketingConsent, customData, locale, importMeta }) {
    const _resp = await (0, client_1.sdkRequest)({
        method: "POST",
        path: `/customers`,
        operationId: "createCustomer",
        body: {
            email,
            id,
            name,
            marketing_consent: marketingConsent,
            custom_data: customData,
            locale,
            import_meta: importMeta,
        },
    });
    return _resp.data;
}
/**
 * Get a customer
 *
 * Returns a customer using its ID.
 *
 * @param customerId - Paddle ID of the customer entity to work with.
 */
async function getCustomer({ customerId }) {
    (0, validation_1.validatePattern)("customer_id", customerId, "^ctm_[a-z\\d]{26}$");
    const _resp = await (0, client_1.sdkRequest)({
        method: "GET",
        path: `/customers/${encodeURIComponent(String(customerId))}`,
        operationId: "getCustomer",
    });
    return _resp.data;
}
/**
 * Update a customer
 *
 * Updates a customer using its ID. If successful, your response includes a copy of
 * the updated customer entity.
 *
 * @param customerId - Paddle ID of the customer entity to work with.
 * @param name - Full name of this customer. Required when creating transactions
 *   where `collection_mode` is `manual` (invoices).
 * @param email - Email address for this customer.
 * @param marketingConsent - Whether this customer opted into marketing from you.
 *   `false` unless customers check the marketing consent box when using Paddle
 *   Checkout. Set automatically by Paddle.
 * @param status - Whether this entity can be used in Paddle.
 * @param customData - Your own structured key-value data.
 * @param locale - Valid IETF BCP 47 short form locale tag.
 * @param importMeta - Import information for this entity. `null` if this entity
 *   is not imported.
 */
async function updateCustomer({ customerId, name, email, marketingConsent, status, customData, locale, importMeta }) {
    (0, validation_1.validatePattern)("customer_id", customerId, "^ctm_[a-z\\d]{26}$");
    if (status != null) {
        (0, validation_1.validateEnum)("status", status, ["active", "archived"]);
    }
    const _resp = await (0, client_1.sdkRequest)({
        method: "PATCH",
        path: `/customers/${encodeURIComponent(String(customerId))}`,
        operationId: "updateCustomer",
        body: {
            name,
            email,
            marketing_consent: marketingConsent,
            status,
            custom_data: customData,
            locale,
            import_meta: importMeta,
        },
    });
    return _resp.data;
}
__exportStar(require("./addresses"), exports);
__exportStar(require("./businesses"), exports);
__exportStar(require("./creditBalances"), exports);
__exportStar(require("./authToken"), exports);
__exportStar(require("./portalSessions"), exports);
__exportStar(require("./paymentMethods"), exports);

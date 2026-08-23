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
exports.listCheckoutDomains = listCheckoutDomains;
exports.getCheckoutDomain = getCheckoutDomain;
exports.deleteCheckoutDomain = deleteCheckoutDomain;
const client_1 = require("../../client");
const validation_1 = require("../../validation");
/**
 * List checkout domains
 *
 * Returns a paginated list of checkout domains submitted for your account. Use the
 * query parameters to page through results.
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
 * @param domain - Filter results to include the specified fully qualified domain
 *   name (FQDN), its ancestors, and any of its subdomains. For example, if you
 *   provide `app.example.com`, the results include `app.example.com`,
 *   `example.com` and any subdomains such as `cool.app.example.com`.
 * @param orderBy - Order returned entities by the specified field and direction
 *   (`[ASC]` or `[DESC]`). For example, `?order_by=id[ASC]`. Valid fields for
 *   ordering: `id`, `created_at`, and `updated_at`.
 * @param status - Return entities that match the specified status. Use a
 *   comma-separated list to specify multiple status values.
 */
async function listCheckoutDomains({ id, after, perPage, domain, orderBy, status }) {
    if (perPage != null) {
        (0, validation_1.validateRange)("per_page", perPage, { max: 200 });
    }
    const _resp = await (0, client_1.sdkRequest)({
        method: "GET",
        path: `/checkout-domains`,
        operationId: "listCheckoutDomains",
        query: {
            "id": id,
            "after": after,
            "per_page": perPage,
            "domain": domain,
            "order_by": orderBy,
            "status": status,
        },
    });
    return _resp.data;
}
/**
 * Get a checkout domain
 *
 * Returns a checkout domain using its ID. The response includes the domain's
 * approval status and payment method verification details.
 *
 * @param domainId - Paddle ID of the checkout domain entity to work with.
 */
async function getCheckoutDomain({ domainId }) {
    const _resp = await (0, client_1.sdkRequest)({
        method: "GET",
        path: `/checkout-domains/${encodeURIComponent(String(domainId))}`,
        operationId: "getCheckoutDomain",
    });
    return _resp.data;
}
/**
 * Delete a checkout domain
 *
 * Deletes a checkout domain using its ID. Deleted checkout domains are no longer
 * able to be used to load checkouts for your account.
 *
 * @param domainId - Paddle ID of the checkout domain entity to work with.
 */
async function deleteCheckoutDomain({ domainId }) {
    const _resp = await (0, client_1.sdkRequest)({
        method: "DELETE",
        path: `/checkout-domains/${encodeURIComponent(String(domainId))}`,
        operationId: "deleteCheckoutDomain",
    });
    return _resp.data;
}
__exportStar(require("./verifyPaymentMethod"), exports);

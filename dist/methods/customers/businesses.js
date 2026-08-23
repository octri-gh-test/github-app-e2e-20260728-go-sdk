"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listBusinesses = listBusinesses;
exports.createBusiness = createBusiness;
exports.getBusiness = getBusiness;
exports.updateBusiness = updateBusiness;
const client_1 = require("../../client");
const validation_1 = require("../../validation");
/**
 * List businesses for a customer
 *
 * Returns a paginated list of businesses for a customer. Use the query parameters
 * to page through results. By default, Paddle returns businesses that are
 * `active`. Use the `status` query parameter to return businesses that are
 * archived.
 *
 * @param customerId - Paddle ID of the customer entity to work with.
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
 *   ordering: `id`.
 * @param status - Return entities that match the specified status. Use a
 *   comma-separated list to specify multiple status values.
 * @param search - Return entities that match a search query. Searches all
 *   fields, including contacts, except `status`, `created_at`, and `updated_at`.
 */
async function listBusinesses({ customerId, id, after, perPage, orderBy, status, search }) {
    (0, validation_1.validatePattern)("customer_id", customerId, "^ctm_[a-z\\d]{26}$");
    if (perPage != null) {
        (0, validation_1.validateRange)("per_page", perPage, { max: 200 });
    }
    if (search != null) {
        (0, validation_1.validateLength)("search", search, { max: 100 });
    }
    const _resp = await (0, client_1.sdkRequest)({
        method: "GET",
        path: `/customers/${encodeURIComponent(String(customerId))}/businesses`,
        operationId: "listBusinesses",
        query: {
            "id": id,
            "after": after,
            "per_page": perPage,
            "order_by": orderBy,
            "status": status,
            "search": search,
        },
    });
    return _resp.data;
}
/**
 * Create a business for a customer
 *
 * Creates a new business for a customer. If successful, your response includes a
 * copy of the new business entity.
 *
 * @param customerId - Paddle ID of the customer entity to work with.
 * @param name - Name of this business.
 * @param companyNumber - Company number for this business.
 * @param taxIdentifier - Tax or VAT Number for this business.
 * @param contacts - List of contacts related to this business, typically used
 *   for sending invoices.
 * @param customData - Your own structured key-value data.
 * @param importMeta - Import information for this entity. `null` if this entity
 *   is not imported.
 */
async function createBusiness({ customerId, name, id, companyNumber, taxIdentifier, contacts, customData, importMeta }) {
    (0, validation_1.validatePattern)("customer_id", customerId, "^ctm_[a-z\\d]{26}$");
    (0, validation_1.validateLength)("name", name, { min: 1 });
    if (companyNumber != null) {
        (0, validation_1.validateLength)("company_number", companyNumber, { max: 1024 });
    }
    if (taxIdentifier != null) {
        (0, validation_1.validateLength)("tax_identifier", taxIdentifier, { max: 1024 });
    }
    if (contacts != null) {
        (0, validation_1.validateItems)("contacts", contacts, { max: 100 });
    }
    const _resp = await (0, client_1.sdkRequest)({
        method: "POST",
        path: `/customers/${encodeURIComponent(String(customerId))}/businesses`,
        operationId: "createBusiness",
        body: {
            name,
            id,
            company_number: companyNumber,
            tax_identifier: taxIdentifier,
            contacts,
            custom_data: customData,
            import_meta: importMeta,
        },
    });
    return _resp.data;
}
/**
 * Get a business for a customer
 *
 * Returns a business for a customer using its ID and related customer ID.
 *
 * @param businessId - Paddle ID of the business entity to work with.
 * @param customerId - Paddle ID of the customer entity to work with.
 */
async function getBusiness({ businessId, customerId }) {
    (0, validation_1.validatePattern)("customer_id", customerId, "^ctm_[a-z\\d]{26}$");
    const _resp = await (0, client_1.sdkRequest)({
        method: "GET",
        path: `/customers/${encodeURIComponent(String(customerId))}/businesses/${encodeURIComponent(String(businessId))}`,
        operationId: "getBusiness",
    });
    return _resp.data;
}
/**
 * Update a business for a customer
 *
 * Updates a business for a customer using its ID and related customer ID. If
 * successful, your response includes a copy of the updated business entity.
 *
 * @param businessId - Paddle ID of the business entity to work with.
 * @param customerId - Paddle ID of the customer entity to work with.
 * @param name - Name of this business.
 * @param companyNumber - Company number for this business.
 * @param taxIdentifier - Tax or VAT Number for this business.
 * @param status - Whether this entity can be used in Paddle.
 * @param contacts - List of contacts related to this business, typically used
 *   for sending invoices.
 * @param customData - Your own structured key-value data.
 */
async function updateBusiness({ businessId, customerId, name, companyNumber, taxIdentifier, status, contacts, customData }) {
    (0, validation_1.validatePattern)("customer_id", customerId, "^ctm_[a-z\\d]{26}$");
    if (name != null) {
        (0, validation_1.validateLength)("name", name, { min: 1 });
    }
    if (companyNumber != null) {
        (0, validation_1.validateLength)("company_number", companyNumber, { max: 1024 });
    }
    if (taxIdentifier != null) {
        (0, validation_1.validateLength)("tax_identifier", taxIdentifier, { max: 1024 });
    }
    if (status != null) {
        (0, validation_1.validateEnum)("status", status, ["active", "archived"]);
    }
    if (contacts != null) {
        (0, validation_1.validateItems)("contacts", contacts, { max: 100 });
    }
    const _resp = await (0, client_1.sdkRequest)({
        method: "PATCH",
        path: `/customers/${encodeURIComponent(String(customerId))}/businesses/${encodeURIComponent(String(businessId))}`,
        operationId: "updateBusiness",
        body: {
            name,
            company_number: companyNumber,
            tax_identifier: taxIdentifier,
            status,
            contacts,
            custom_data: customData,
        },
    });
    return _resp.data;
}

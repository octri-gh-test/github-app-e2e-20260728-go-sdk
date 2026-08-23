"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listAddresses = listAddresses;
exports.createAddress = createAddress;
exports.getAddress = getAddress;
exports.updateAddress = updateAddress;
const client_1 = require("../../client");
const validation_1 = require("../../validation");
/**
 * Lists every address associated with the selected customer.
 *
 * Returns a paginated list of addresses for a customer. Use the query parameters
 * to page through results. By default, Paddle returns addresses that are `active`.
 * Use the `status` query parameter to return addresses that are archived.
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
 * @param search - Return entities that match a search query. Searches all fields
 *   except `status`, `created_at`, and `updated_at`.
 */
async function listAddresses({ customerId, id, after, perPage, orderBy, status, search }) {
    (0, validation_1.validatePattern)("customer_id", customerId, "^ctm_[a-z\\d]{26}$");
    if (perPage != null) {
        (0, validation_1.validateRange)("per_page", perPage, { max: 200 });
    }
    if (search != null) {
        (0, validation_1.validateLength)("search", search, { max: 100 });
    }
    const _resp = await (0, client_1.sdkRequest)({
        method: "GET",
        path: `/customers/${encodeURIComponent(String(customerId))}/addresses`,
        operationId: "listAddresses",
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
 * Create an address for a customer
 *
 * Creates a new address for a customer. For tax calculation, fraud prevention, and
 * compliance purposes, you must include a `postal_code` when creating addresses
 * for some countries. For example, ZIP codes in the USA and postcodes in the UK.
 * See: [Supported
 * countries](https://developer.paddle.com/concepts/sell/supported-countries-locales)
 * If successful, your response includes a copy of the new address entity.
 *
 * @param customerId - Paddle ID of the customer entity to work with.
 * @param countryCode - Supported two-letter ISO 3166-1 alpha-2 country code for
 *   this address.
 * @param description - Memorable description for this address.
 * @param firstLine - First line of this address.
 * @param secondLine - Second line of this address.
 * @param city - City of this address.
 * @param postalCode - ZIP or postal code of this address. Required for some
 *   countries.
 * @param region - State, county, or region of this address.
 * @param customData - Your own structured key-value data.
 * @param importMeta - Import information for this entity. `null` if this entity
 *   is not imported.
 */
async function createAddress({ customerId, countryCode, id, description, firstLine, secondLine, city, postalCode, region, customData, importMeta }) {
    (0, validation_1.validatePattern)("customer_id", customerId, "^ctm_[a-z\\d]{26}$");
    if (description != null) {
        (0, validation_1.validateLength)("description", description, { max: 1024 });
    }
    if (firstLine != null) {
        (0, validation_1.validateLength)("first_line", firstLine, { max: 1024 });
    }
    if (secondLine != null) {
        (0, validation_1.validateLength)("second_line", secondLine, { max: 1024 });
    }
    if (city != null) {
        (0, validation_1.validateLength)("city", city, { max: 200 });
    }
    if (postalCode != null) {
        (0, validation_1.validateLength)("postal_code", postalCode, { max: 200 });
    }
    if (region != null) {
        (0, validation_1.validateLength)("region", region, { max: 200 });
    }
    const _resp = await (0, client_1.sdkRequest)({
        method: "POST",
        path: `/customers/${encodeURIComponent(String(customerId))}/addresses`,
        operationId: "createAddress",
        body: {
            country_code: countryCode,
            id,
            description,
            first_line: firstLine,
            second_line: secondLine,
            city,
            postal_code: postalCode,
            region,
            custom_data: customData,
            import_meta: importMeta,
        },
    });
    return _resp.data;
}
/**
 * Get an address for a customer
 *
 * Returns an address for a customer using its ID and related customer ID.
 *
 * @param addressId - Paddle ID of the address entity to work with.
 * @param customerId - Paddle ID of the customer entity to work with.
 */
async function getAddress({ addressId, customerId }) {
    (0, validation_1.validatePattern)("customer_id", customerId, "^ctm_[a-z\\d]{26}$");
    const _resp = await (0, client_1.sdkRequest)({
        method: "GET",
        path: `/customers/${encodeURIComponent(String(customerId))}/addresses/${encodeURIComponent(String(addressId))}`,
        operationId: "getAddress",
    });
    return _resp.data;
}
/**
 * Update an address for a customer
 *
 * Updates an address for a customer using its ID and related customer ID. If
 * successful, your response includes a copy of the updated address entity.
 *
 * @param addressId - Paddle ID of the address entity to work with.
 * @param customerId - Paddle ID of the customer entity to work with.
 * @param description - Memorable description for this address.
 * @param firstLine - First line of this address.
 * @param secondLine - Second line of this address.
 * @param city - City of this address.
 * @param postalCode - ZIP or postal code of this address. Required for some
 *   countries.
 * @param region - State, county, or region of this address.
 * @param countryCode - Supported two-letter ISO 3166-1 alpha-2 country code for
 *   this address.
 * @param customData - Your own structured key-value data.
 * @param status - Whether this entity can be used in Paddle.
 */
async function updateAddress({ addressId, customerId, description, firstLine, secondLine, city, postalCode, region, countryCode, customData, status }) {
    (0, validation_1.validatePattern)("customer_id", customerId, "^ctm_[a-z\\d]{26}$");
    if (description != null) {
        (0, validation_1.validateLength)("description", description, { max: 1024 });
    }
    if (firstLine != null) {
        (0, validation_1.validateLength)("first_line", firstLine, { max: 1024 });
    }
    if (secondLine != null) {
        (0, validation_1.validateLength)("second_line", secondLine, { max: 1024 });
    }
    if (city != null) {
        (0, validation_1.validateLength)("city", city, { max: 200 });
    }
    if (postalCode != null) {
        (0, validation_1.validateLength)("postal_code", postalCode, { max: 200 });
    }
    if (region != null) {
        (0, validation_1.validateLength)("region", region, { max: 200 });
    }
    if (status != null) {
        (0, validation_1.validateEnum)("status", status, ["active", "archived"]);
    }
    const _resp = await (0, client_1.sdkRequest)({
        method: "PATCH",
        path: `/customers/${encodeURIComponent(String(customerId))}/addresses/${encodeURIComponent(String(addressId))}`,
        operationId: "updateAddress",
        body: {
            description,
            first_line: firstLine,
            second_line: secondLine,
            city,
            postal_code: postalCode,
            region,
            country_code: countryCode,
            custom_data: customData,
            status,
        },
    });
    return _resp.data;
}

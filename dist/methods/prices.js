"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listPrices = listPrices;
exports.createPrice = createPrice;
exports.getPrice = getPrice;
exports.updatePrice = updatePrice;
const client_1 = require("../client");
const validation_1 = require("../validation");
/**
 * List prices
 *
 * Returns a paginated list of prices. Use the query parameters to page through
 * results. By default, Paddle returns prices that are `active`. Use the `status`
 * query parameter to return prices that are archived. Use the `include` parameter
 * to include the related product entity in the response.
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
 * @param include - Include related entities in the response.
 * @param orderBy - Order returned entities by the specified field and direction
 *   (`[ASC]` or `[DESC]`). For example, `?order_by=id[ASC]`. Valid fields for
 *   ordering: `billing_cycle.frequency`, `billing_cycle.interval`, `id`,
 *   `product_id`, `quantity.maximum`, `quantity.minimum`, `status`, `tax_mode`,
 *   `unit_price.amount`, and `unit_price.currency_code`.
 * @param productId - Return entities related to the specified product. Use a
 *   comma-separated list to specify multiple product IDs.
 * @param status - Return entities that match the specified status. Use a
 *   comma-separated list to specify multiple status values.
 * @param recurring - Determine whether returned entities are for recurring
 *   prices (`true`) or one-time prices (`false`).
 * @param billingCycleInterval - Return entities where the price billing cycle
 *   interval matches this value.
 * @param billingCycleFrequency - Return entities where the price billing cycle
 *   frequency matches this value.
 * @param type_ - Return items that match the specified type.
 */
async function listPrices({ id, after, perPage, include, orderBy, productId, status, recurring, billingCycleInterval, billingCycleFrequency, type: type_ }) {
    if (perPage != null) {
        (0, validation_1.validateRange)("per_page", perPage, { max: 200 });
    }
    if (billingCycleInterval != null) {
        (0, validation_1.validateEnum)("billing_cycle.interval", billingCycleInterval, ["day", "week", "month", "year"]);
    }
    if (billingCycleFrequency != null) {
        (0, validation_1.validateRange)("billing_cycle.frequency", billingCycleFrequency, { min: 1 });
    }
    if (type_ != null) {
        (0, validation_1.validateEnum)("type", type_, ["custom", "standard"]);
    }
    const _resp = await (0, client_1.sdkRequest)({
        method: "GET",
        path: `/prices`,
        operationId: "listPrices",
        query: {
            "id": id,
            "after": after,
            "per_page": perPage,
            "include": include,
            "order_by": orderBy,
            "product_id": productId,
            "status": status,
            "recurring": recurring,
            "billing_cycle.interval": billingCycleInterval,
            "billing_cycle.frequency": billingCycleFrequency,
            "type": type_,
        },
    });
    return _resp.data;
}
/**
 * Create a price
 *
 * Creates a new price. Prices describe how you charge for products. You must
 * include a `product_id` in your request to relate this price to a product. If you
 * omit the `quantity` object, Paddle automatically sets a minimum of `1` and a
 * maximum of `100` for you. This means the most units that a customer can buy is
 * 100. Set a quantity if you'd like to offer a different amount. If successful,
 * your response includes a copy of the new price entity.
 *
 * @param description - Internal description for this price, not shown to
 *   customers. Typically notes for your team.
 * @param productId - Paddle ID for the product that this price is for, prefixed
 *   with `pro_`.
 * @param unitPrice - Base price. This price applies to all customers, except for
 *   customers located in countries where you have `unit_price_overrides`.
 * @param type_ - Type of item. Standard items are considered part of your
 *   catalog and are shown in the Paddle dashboard. If omitted, defaults to
 *   `standard`.
 * @param billingCycle - How often this price should be charged. `null` if price
 *   is non-recurring (one-time). If omitted, defaults to `null`.
 * @param trialPeriod - Trial period for the product related to this price. The
 *   billing cycle begins once the trial period is over. `null` for no trial
 *   period. Requires `billing_cycle`. If omitted, defaults to `null`.
 * @param taxMode - How tax is calculated for this price. If omitted, defaults to
 *   `account_setting`.
 * @param unitPriceOverrides - List of unit price overrides. Use to override the
 *   base price with a custom price and currency for a country or group of
 *   countries.
 * @param quantity - Limits on how many times the related product can be
 *   purchased at this price. Useful for discount campaigns. If omitted, defaults
 *   to 1-100.
 * @param customData - Your own structured key-value data.
 * @param importMeta - Import information for this entity. `null` if this entity
 *   is not imported.
 */
async function createPrice({ description, productId, unitPrice, id, type: type_, name, billingCycle, trialPeriod, taxMode, unitPriceOverrides, quantity, customData, importMeta }) {
    (0, validation_1.validateLength)("description", description, { min: 2, max: 500 });
    (0, validation_1.validatePattern)("description", description, ".*\\S.*");
    if (unitPriceOverrides != null) {
        (0, validation_1.validateItems)("unit_price_overrides", unitPriceOverrides, { max: 250 });
    }
    const _resp = await (0, client_1.sdkRequest)({
        method: "POST",
        path: `/prices`,
        operationId: "createPrice",
        body: {
            description,
            product_id: productId,
            unit_price: (0, client_1.toWire)(unitPrice, "Money"),
            id,
            type: type_,
            name,
            billing_cycle: billingCycle,
            trial_period: trialPeriod,
            tax_mode: taxMode,
            unit_price_overrides: (0, client_1.toWire)(unitPriceOverrides, "UnitPriceOverride"),
            quantity,
            custom_data: customData,
            import_meta: importMeta,
        },
    });
    return _resp.data;
}
/**
 * Get a price
 *
 * Returns a price using its ID. Use the `include` parameter to include the related
 * product entity in the response.
 *
 * @param priceId - Paddle ID of the price entity to work with.
 * @param include - Include related entities in the response.
 */
async function getPrice({ priceId, include }) {
    const _resp = await (0, client_1.sdkRequest)({
        method: "GET",
        path: `/prices/${encodeURIComponent(String(priceId))}`,
        operationId: "getPrice",
        query: {
            "include": include,
        },
    });
    return _resp.data;
}
/**
 * Update a price
 *
 * Updates a price using its ID. If successful, your response includes a copy of
 * the updated price entity.
 *
 * @param priceId - Paddle ID of the price entity to work with.
 * @param description - Internal description for this price, not shown to
 *   customers. Typically notes for your team.
 * @param billingCycle - How often this price should be charged. `null` if price
 *   is non-recurring (one-time).
 * @param trialPeriod - Trial period for the product related to this price. The
 *   billing cycle begins once the trial period is over. `null` for no trial
 *   period. Requires `billing_cycle`.
 * @param unitPrice - Base price. This price applies to all customers, except for
 *   customers located in countries where you have `unit_price_overrides`.
 * @param unitPriceOverrides - List of unit price overrides. Use to override the
 *   base price with a custom price and currency for a country or group of
 *   countries.
 * @param quantity - Limits on how many times the related product can be
 *   purchased at this price. Useful for discount campaigns.
 * @param status - Whether this entity can be used in Paddle.
 * @param customData - Your own structured key-value data.
 */
async function updatePrice({ priceId, description, type: type_, name, billingCycle, trialPeriod, taxMode, unitPrice, unitPriceOverrides, quantity, status, customData }) {
    if (description != null) {
        (0, validation_1.validateLength)("description", description, { min: 2, max: 500 });
        (0, validation_1.validatePattern)("description", description, ".*\\S.*");
    }
    if (unitPriceOverrides != null) {
        (0, validation_1.validateItems)("unit_price_overrides", unitPriceOverrides, { max: 250 });
    }
    if (status != null) {
        (0, validation_1.validateEnum)("status", status, ["active", "archived"]);
    }
    const _resp = await (0, client_1.sdkRequest)({
        method: "PATCH",
        path: `/prices/${encodeURIComponent(String(priceId))}`,
        operationId: "updatePrice",
        body: {
            description,
            type: type_,
            name,
            billing_cycle: billingCycle,
            trial_period: trialPeriod,
            tax_mode: taxMode,
            unit_price: (0, client_1.toWire)(unitPrice, "Money"),
            unit_price_overrides: (0, client_1.toWire)(unitPriceOverrides, "UnitPriceOverride"),
            quantity,
            status,
            custom_data: customData,
        },
    });
    return _resp.data;
}

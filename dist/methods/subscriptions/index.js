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
exports.listSubscriptions = listSubscriptions;
exports.getSubscription = getSubscription;
exports.updateSubscription = updateSubscription;
const client_1 = require("../../client");
const validation_1 = require("../../validation");
/**
 * List subscriptions
 *
 * Returns a paginated list of subscriptions. Use the query parameters to page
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
 * @param addressId - Return entities related to the specified address. Use a
 *   comma-separated list to specify multiple address IDs.
 * @param collectionMode - Return entities that match the specified collection
 *   mode.
 * @param customerId - Return entities related to the specified customer. Use a
 *   comma-separated list to specify multiple customer IDs.
 * @param orderBy - Order returned entities by the specified field and direction
 *   (`[ASC]` or `[DESC]`). For example, `?order_by=id[ASC]`. Valid fields for
 *   ordering: `id`.
 * @param priceId - Return entities related to the specified price. Use a
 *   comma-separated list to specify multiple price IDs.
 * @param scheduledChangeAction - Return subscriptions that have a scheduled
 *   change. Use a comma-separated list to specify multiple scheduled change
 *   actions.
 * @param nextBilledAt - Return entities next billed at a specific time. Pass
 *   `null` to return entities with no next billing date.
 * @param status - Return entities that match the specified status. Use a
 *   comma-separated list to specify multiple status values.
 */
async function listSubscriptions({ id, after, perPage, addressId, collectionMode, customerId, orderBy, priceId, scheduledChangeAction, nextBilledAt, status }) {
    if (perPage != null) {
        (0, validation_1.validateRange)("per_page", perPage, { max: 200 });
    }
    if (collectionMode != null) {
        (0, validation_1.validateEnum)("collection_mode", collectionMode, ["automatic", "manual"]);
    }
    const _resp = await (0, client_1.sdkRequest)({
        method: "GET",
        path: `/subscriptions`,
        operationId: "listSubscriptions",
        query: {
            "id": id,
            "after": after,
            "per_page": perPage,
            "address_id": addressId,
            "collection_mode": collectionMode,
            "customer_id": customerId,
            "order_by": orderBy,
            "price_id": priceId,
            "scheduled_change_action": scheduledChangeAction,
            "next_billed_at": nextBilledAt,
            "status": status,
        },
    });
    return _resp.data;
}
/**
 * Get a subscription
 *
 * Returns a subscription using its ID. Use the `include` parameter to include
 * transaction information in the response.
 *
 * @param subscriptionId - Paddle ID of the subscription entity to work with.
 * @param include - Include related entities in the response. Use a
 *   comma-separated list to specify multiple entities.
 */
async function getSubscription({ subscriptionId, include }) {
    const _resp = await (0, client_1.sdkRequest)({
        method: "GET",
        path: `/subscriptions/${encodeURIComponent(String(subscriptionId))}`,
        operationId: "getSubscription",
        query: {
            "include": include,
        },
    });
    return _resp.data;
}
/**
 * Update a subscription
 *
 * Updates a subscription using its ID. When making changes to items or the next
 * billing date for a subscription, you must include the `proration_billing_mode`
 * field to tell Paddle how to bill for those changes. Send the complete list of
 * items that you'd like to be on a subscription — including existing items. If you
 * omit items, they're removed from the subscription. For each item, send
 * `price_id` and `quantity`. Paddle responds with the full price object for each
 * price. If you're updating an existing item, you can omit the `quantity` if you
 * don't want to update it. If successful, your response includes a copy of the
 * updated subscription entity. When an update results in an immediate charge,
 * responses may take longer than usual while a payment attempt is processed.
 *
 * @param subscriptionId - Paddle ID of the subscription entity to work with.
 * @param customerId - Paddle ID of the customer that this subscription is for,
 *   prefixed with `ctm_`. Include to change the customer for a subscription.
 * @param addressId - Paddle ID of the address that this subscription is for,
 *   prefixed with `add_`. Include to change the address for a subscription.
 * @param businessId - Paddle ID of the business that this subscription is for,
 *   prefixed with `biz_`. Include to change the business for a subscription.
 * @param currencyCode - Supported three-letter ISO 4217 currency code. Include
 *   to change the currency that a subscription bills in. When changing
 *   `collection_mode` to `manual`, you may need to change currency code to `USD`,
 *   `EUR`, or `GBP`.
 * @param nextBilledAt - RFC 3339 datetime string of when this subscription is
 *   next scheduled to be billed. Include to change the next billing date.
 * @param discount - Details of the discount applied to this subscription.
 *   Include to add a discount to a subscription. `null` to remove a discount.
 * @param collectionMode - How payment is collected for transactions created for
 *   this subscription. `automatic` for checkout, `manual` for invoices.
 * @param billingDetails - Details for invoicing. Required if `collection_mode`
 *   is `manual`. `null` if changing `collection_mode` to `automatic`.
 * @param scheduledChange - Change that's scheduled to be applied to a
 *   subscription. When updating, you may only set to `null` to remove a scheduled
 *   change. Use the pause subscription, cancel subscription, and resume
 *   subscription operations to create scheduled changes.
 * @param items - List of items on this subscription. Only recurring items may be
 *   added. Send the complete list of items that should be on this subscription,
 *   including existing items to retain.
 * @param customData - Your own structured key-value data.
 * @param prorationBillingMode - How Paddle should handle proration calculation
 *   for changes made to a subscription or its items. Required when making changes
 *   that impact billing. For automatically-collected subscriptions, responses may
 *   take longer than usual if a proration billing mode that collects for payment
 *   immediately is used.
 */
async function updateSubscription({ subscriptionId, customerId, addressId, businessId, currencyCode, nextBilledAt, discount, collectionMode, billingDetails, scheduledChange, items, customData, prorationBillingMode, onPaymentFailure }) {
    if (items != null) {
        (0, validation_1.validateItems)("items", items, { min: 1, max: 100 });
    }
    if (prorationBillingMode != null) {
        (0, validation_1.validateEnum)("proration_billing_mode", prorationBillingMode, ["prorated_immediately", "prorated_next_billing_period", "full_immediately", "full_next_billing_period", "do_not_bill"]);
    }
    const _resp = await (0, client_1.sdkRequest)({
        method: "PATCH",
        path: `/subscriptions/${encodeURIComponent(String(subscriptionId))}`,
        operationId: "updateSubscription",
        body: {
            customer_id: customerId,
            address_id: addressId,
            business_id: businessId,
            currency_code: currencyCode,
            next_billed_at: nextBilledAt,
            discount,
            collection_mode: collectionMode,
            billing_details: billingDetails,
            scheduled_change: scheduledChange,
            items,
            custom_data: customData,
            proration_billing_mode: prorationBillingMode,
            on_payment_failure: onPaymentFailure,
        },
    });
    return _resp.data;
}
__exportStar(require("./history"), exports);
__exportStar(require("./cancel"), exports);
__exportStar(require("./pause"), exports);
__exportStar(require("./resume"), exports);
__exportStar(require("./activate"), exports);
__exportStar(require("./updatePaymentMethodTransaction"), exports);
__exportStar(require("./preview"), exports);
__exportStar(require("./charge"), exports);

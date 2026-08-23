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
exports.createSubscriptionCharge = createSubscriptionCharge;
const client_1 = require("../../../client");
const validation_1 = require("../../../validation");
/**
 * Create a one-time charge for a subscription
 *
 * Creates a new one-time charge for a subscription. Use to bill non-recurring
 * items to a subscription. Non-recurring items are price entities where the
 * `billing_cycle` is `null`. If successful, Paddle responds with the updated
 * subscription entity. However, one-time charges aren't held against the
 * subscription entity, so the charges billed aren't returned in the response. Once
 * created, to get details of a one-time charge: * When created with
 * `effective_from` as `next_billing_period`, get the subscription the charge was
 * billed to and use the `include` query parameter with the `next_transaction`
 * value. * When created with `effective_from` as `immediately`, list transactions
 * and use the `subscription_id` query parameter with the subscription ID of the
 * subscription the charge was billed to. When an update results in an immediate
 * charge, responses may take longer than usual while a payment attempt is
 * processed.
 *
 * @param subscriptionId - Paddle ID of the subscription entity to work with.
 * @param effectiveFrom - When one-time charges should be billed.
 * @param items - List of one-time charges to bill for. Only prices where the
 *   `billing_cycle` is `null` may be added. You can charge for items that you've
 *   added to your catalog by passing the Paddle ID of an existing price entity, or
 *   you can charge for non-catalog items by passing a price object. Non-catalog
 *   items can be for existing products, or you can pass a product object as part
 *   of your price to charge for a non-catalog product.
 */
async function createSubscriptionCharge({ subscriptionId, effectiveFrom, items, onPaymentFailure }) {
    (0, validation_1.validateItems)("items", items, { min: 1, max: 100 });
    const _resp = await (0, client_1.sdkRequest)({
        method: "POST",
        path: `/subscriptions/${encodeURIComponent(String(subscriptionId))}/charge`,
        operationId: "createSubscriptionCharge",
        body: {
            effective_from: effectiveFrom,
            items,
            on_payment_failure: onPaymentFailure,
        },
    });
    return _resp.data;
}
__exportStar(require("./preview"), exports);

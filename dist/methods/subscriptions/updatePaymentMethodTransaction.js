"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSubscriptionUpdatePaymentMethodTransaction = getSubscriptionUpdatePaymentMethodTransaction;
const client_1 = require("../../client");
/**
 * Get a transaction to update payment method
 *
 * Returns a transaction that you can pass to a checkout to let customers update
 * their payment details. Only for subscriptions where `collection_mode` is
 * `automatic`. The transaction returned depends on the status of the related
 * subscription: * Where a subscription is `past_due`, it returns the most recent
 * `past_due` transaction. * Where a subscription is `active`, it creates a new
 * zero amount transaction for the items on a subscription. You can use the
 * returned `checkout.url`, or pass the returned transaction ID to Paddle.js to
 * open a checkout to present customers with a way of updating their payment
 * details. The `customer`, `address`, `business`, `discount`, `adjustments` and
 * `adjustments_totals` properties are only returned in the response if the API key
 * has read permissions for those related entities.
 *
 * @param subscriptionId - Paddle ID of the subscription entity to work with.
 */
async function getSubscriptionUpdatePaymentMethodTransaction({ subscriptionId }) {
    const _resp = await (0, client_1.sdkRequest)({
        method: "GET",
        path: `/subscriptions/${encodeURIComponent(String(subscriptionId))}/update-payment-method-transaction`,
        operationId: "getSubscriptionUpdatePaymentMethodTransaction",
    });
    return _resp.data;
}

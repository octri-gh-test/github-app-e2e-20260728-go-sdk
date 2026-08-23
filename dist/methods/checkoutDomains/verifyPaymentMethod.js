"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyCheckoutDomainPaymentMethod = verifyCheckoutDomainPaymentMethod;
const client_1 = require("../../client");
const validation_1 = require("../../validation");
/**
 * Verify a payment method for a checkout domain
 *
 * Triggers payment method verification for a checkout domain. Currently supports
 * Apple Pay only. Before verifying, the checkout domain must be in `approved`
 * status and the domain association file must be correctly hosted.
 *
 * @param domainId - Paddle ID of the checkout domain entity to work with.
 * @param paymentMethod - Payment method to verify. Currently only apple_pay is
 *   supported.
 */
async function verifyCheckoutDomainPaymentMethod({ domainId, paymentMethod }) {
    (0, validation_1.validateEnum)("payment_method", paymentMethod, ["apple_pay"]);
    const _resp = await (0, client_1.sdkRequest)({
        method: "POST",
        path: `/checkout-domains/${encodeURIComponent(String(domainId))}/verify-payment-method`,
        operationId: "verifyCheckoutDomainPaymentMethod",
        body: {
            payment_method: paymentMethod,
        },
    });
    return _resp.data;
}

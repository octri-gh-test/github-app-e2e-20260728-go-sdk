"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateCustomerAuthenticationToken = generateCustomerAuthenticationToken;
const client_1 = require("../../client");
const validation_1 = require("../../validation");
/**
 * Generate an authentication token for a customer
 *
 * Generates an authentication token for a customer. You can pass a generated
 * authentication token to Paddle.js when opening a checkout to let customers work
 * with saved payment methods. Authentication tokens are temporary and shouldn't be
 * cached. They're valid until the `expires_at` date returned in the response.
 *
 * @param customerId - Paddle ID of the customer entity to work with.
 */
async function generateCustomerAuthenticationToken({ customerId }) {
    (0, validation_1.validatePattern)("customer_id", customerId, "^ctm_[a-z\\d]{26}$");
    const _resp = await (0, client_1.sdkRequest)({
        method: "POST",
        path: `/customers/${encodeURIComponent(String(customerId))}/auth-token`,
        operationId: "generateCustomerAuthenticationToken",
    });
    return _resp.data;
}

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listCreditBalances = listCreditBalances;
const client_1 = require("../../client");
const validation_1 = require("../../validation");
/**
 * List credit balances for a customer
 *
 * Returns a list of credit balances for each currency for a customer. Each balance
 * has three totals: * `available`: total available to use. * `reserved`: total
 * temporarily reserved for billed transactions. * `used`: total amount of credit
 * used. Credit is added to the `available` total initially. When used, it moves to
 * the `used` total. The `reserved` total is used when a credit balance is applied
 * to a transaction that's marked as `billed`, like when working with an issued
 * invoice. It's not available for other transactions at this point, but isn't
 * considered `used` until the transaction is completed. If a `billed` transaction
 * is `canceled`, any reserved credit moves back to `available`. Credit balances
 * are created automatically by Paddle when you take an action that results in
 * Paddle creating a credit for a customer, like making prorated changes to a
 * subscription. An empty `data` array is returned where a customer has no credit
 * balances. The response is not paginated.
 *
 * @param customerId - Paddle ID of the customer entity to work with.
 * @param currencyCode - Return entities that match the currency code. Use a
 *   comma-separated list to specify multiple currency codes.
 */
async function listCreditBalances({ customerId, currencyCode }) {
    (0, validation_1.validatePattern)("customer_id", customerId, "^ctm_[a-z\\d]{26}$");
    const _resp = await (0, client_1.sdkRequest)({
        method: "GET",
        path: `/customers/${encodeURIComponent(String(customerId))}/credit-balances`,
        operationId: "listCreditBalances",
        query: {
            "currency_code": currencyCode,
        },
    });
    return _resp.data;
}

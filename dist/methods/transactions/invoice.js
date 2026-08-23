"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTransactionInvoice = getTransactionInvoice;
const client_1 = require("../../client");
const validation_1 = require("../../validation");
/**
 * Get a PDF invoice for a transaction
 *
 * Returns a link to an invoice PDF for a transaction. Invoice PDFs are available
 * for both automatically and manually-collected transactions: * The PDF for
 * manually-collected transactions includes payment terms, purchase order number,
 * and notes for your customer. It's a demand for payment from your customer. It's
 * available for transactions that are `billed` or `completed`. * The PDF for
 * automatically-collected transactions lets your customer know that payment was
 * taken successfully. Customers may require this for for tax-reporting purposes.
 * It's available for transactions that are `completed`. Invoice PDFs aren't
 * available for zero-value transactions. The link returned is not a permanent
 * link. It expires after an hour.
 *
 * @param transactionId - Paddle ID of the transaction entity to work with.
 * @param disposition - Determine whether the generated URL should download the
 *   PDF as an attachment saved locally, or open it inline in the browser. Default:
 *   `attachment`.
 */
async function getTransactionInvoice({ transactionId, disposition }) {
    if (disposition != null) {
        (0, validation_1.validateEnum)("disposition", disposition, ["attachment", "inline"]);
    }
    const _resp = await (0, client_1.sdkRequest)({
        method: "GET",
        path: `/transactions/${encodeURIComponent(String(transactionId))}/invoice`,
        operationId: "getTransactionInvoice",
        query: {
            "disposition": disposition,
        },
    });
    return (0, client_1.fromWire)(_resp.data, "GetInvoicePdfResponse");
}

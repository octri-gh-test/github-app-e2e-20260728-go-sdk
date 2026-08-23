"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAdjustmentCreditNote = getAdjustmentCreditNote;
const client_1 = require("../../client");
const validation_1 = require("../../validation");
/**
 * Get a PDF credit note for an adjustment
 *
 * Returns a link to a credit note PDF for an adjustment. Credit note PDFs are
 * created for refunds and credits as a record of an adjustment. The link returned
 * is not a permanent link. It expires after an hour.
 *
 * @param adjustmentId - Paddle ID of the adjustment entity to work with.
 * @param disposition - Determine whether the generated URL should download the
 *   PDF as an attachment saved locally, or open it inline in the browser. Default:
 *   `attachment`.
 */
async function getAdjustmentCreditNote({ adjustmentId, disposition }) {
    if (disposition != null) {
        (0, validation_1.validateEnum)("disposition", disposition, ["attachment", "inline"]);
    }
    const _resp = await (0, client_1.sdkRequest)({
        method: "GET",
        path: `/adjustments/${encodeURIComponent(String(adjustmentId))}/credit-note`,
        operationId: "getAdjustmentCreditNote",
        query: {
            "disposition": disposition,
        },
    });
    return _resp.data;
}

import { AdjustmentCreditNotePdf } from "../../types/adjustments";
import { Disposition, Meta } from "../../types/shared";
export interface GetAdjustmentCreditNoteParams {
    adjustmentId: string;
    disposition?: Disposition;
}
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
export declare function getAdjustmentCreditNote({ adjustmentId, disposition }: GetAdjustmentCreditNoteParams): Promise<{
    /**
     * Adjustment credit note PDF
     */
    data: AdjustmentCreditNotePdf;
    /**
     * Information about this response.
     */
    meta: Meta;
}>;

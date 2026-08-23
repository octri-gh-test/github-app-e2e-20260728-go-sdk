import { AdjustmentCreditNotePdf } from "../../types/adjustments";
import { Disposition, Meta } from "../../types/shared";
import { sdkRequest } from "../../client";
import { validateEnum } from "../../validation";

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
export async function getAdjustmentCreditNote({ adjustmentId, disposition }: GetAdjustmentCreditNoteParams): Promise<{
  /**
   * Adjustment credit note PDF
   */
  data: AdjustmentCreditNotePdf;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  if (disposition != null) {
    validateEnum("disposition", disposition, ["attachment", "inline"] as const);
  }

  const _resp = await sdkRequest<{
  /**
   * Adjustment credit note PDF
   */
  data: AdjustmentCreditNotePdf;
  /**
   * Information about this response.
   */
  meta: Meta;
}>({
    method: "GET",
    path: `/adjustments/${encodeURIComponent(String(adjustmentId))}/credit-note`,
    operationId: "getAdjustmentCreditNote",
    query: {
      "disposition": disposition,
    },
  });
  return _resp.data;
}

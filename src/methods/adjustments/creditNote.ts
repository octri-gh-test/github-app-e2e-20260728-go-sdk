import { AdjustmentCreditNotePdf } from "../../types/adjustments";
import { Disposition, Meta } from "../../types/shared";
import type { ClientConfig } from "../../client";
import { encodePathSegment, queryValue, sdkRequest } from "../../client";

export interface GetAdjustmentCreditNoteParams {
  adjustmentId: string;
  disposition?: Disposition;
}

/**
 * Get a PDF credit note for an adjustment
 *
 * Returns a link to a credit note PDF for an adjustment. Credit note PDFs are created for refunds and credits as a record of an adjustment. The link returned is not a permanent link. It expires after an hour.
 *
 * @param adjustmentId - Paddle ID of the adjustment entity to work with.
 * @param disposition - Determine whether the generated URL should download the
 *   PDF as an attachment saved locally, or open it inline in the browser. Default:
 *   `attachment`.
 */
export async function getAdjustmentCreditNote(
  config: ClientConfig,
  { adjustmentId, disposition }: GetAdjustmentCreditNoteParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  /**
   * Adjustment credit note PDF
   */
  data: AdjustmentCreditNotePdf;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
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
    path: `/adjustments/${encodePathSegment(adjustmentId)}/credit-note`,
    operationId: "getAdjustmentCreditNote",
    responseDecoder: "json",
    query: {
      disposition: queryValue(disposition, "form", false),
    },
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export class AdjustmentsCreditNoteNamespace {
  constructor(private readonly _config: ClientConfig) {}

  /**
   * Get a PDF credit note for an adjustment
   *
   * Returns a link to a credit note PDF for an adjustment. Credit note PDFs are created for refunds and credits as a record of an adjustment. The link returned is not a permanent link. It expires after an hour.
   */
  getAdjustment(
    params: GetAdjustmentCreditNoteParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof getAdjustmentCreditNote> {
    return getAdjustmentCreditNote(this._config, params, requestOptions);
  }
}

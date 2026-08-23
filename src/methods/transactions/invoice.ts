import { GetInvoicePdfResponse } from "../../types/transactions";
import { Disposition } from "../../types/shared";
import type { ClientConfig } from "../../client";
import { encodePathSegment, fromWire, queryValue, sdkRequest } from "../../client";

export interface GetTransactionInvoiceParams {
  transactionId: string;
  disposition?: Disposition;
}

/**
 * Get a PDF invoice for a transaction
 *
 * Returns a link to an invoice PDF for a transaction. Invoice PDFs are available for both automatically and manually-collected transactions: * The PDF for manually-collected transactions includes payment terms, purchase order number, and notes for your customer. It's a demand for payment from your customer. It's available for transactions that are `billed` or `completed`. * The PDF for automatically-collected transactions lets your customer know that payment was taken successfully. Customers may require this for for tax-reporting purposes. It's available for transactions that are `completed`. Invoice PDFs aren't available for zero-value transactions. The link returned is not a permanent link. It expires after an hour.
 *
 * @param transactionId - Paddle ID of the transaction entity to work with.
 * @param disposition - Determine whether the generated URL should download the
 *   PDF as an attachment saved locally, or open it inline in the browser. Default:
 *   `attachment`.
 */
export async function getTransactionInvoice(
  config: ClientConfig,
  { transactionId, disposition }: GetTransactionInvoiceParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<GetInvoicePdfResponse> {
  const _resp = await sdkRequest<GetInvoicePdfResponse>({
    method: "GET",
    path: `/transactions/${encodePathSegment(transactionId)}/invoice`,
    operationId: "getTransactionInvoice",
    responseDecoder: "json",
    query: {
      disposition: queryValue(disposition, "form", false),
    },
    config,
    signal: requestOptions?.signal,
  });
  return fromWire(_resp.data, "GetInvoicePdfResponse") as GetInvoicePdfResponse;
}

export class TransactionsInvoiceNamespace {
  constructor(private readonly _config: ClientConfig) {}

  /**
   * Get a PDF invoice for a transaction
   *
   * Returns a link to an invoice PDF for a transaction. Invoice PDFs are available for both automatically and manually-collected transactions: * The PDF for manually-collected transactions includes payment terms, purchase order number, and notes for your customer. It's a demand for payment from your customer. It's available for transactions that are `billed` or `completed`. * The PDF for automatically-collected transactions lets your customer know that payment was taken successfully. Customers may require this for for tax-reporting purposes. It's available for transactions that are `completed`. Invoice PDFs aren't available for zero-value transactions. The link returned is not a permanent link. It expires after an hour.
   */
  getTransaction(
    params: GetTransactionInvoiceParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof getTransactionInvoice> {
    return getTransactionInvoice(this._config, params, requestOptions);
  }
}

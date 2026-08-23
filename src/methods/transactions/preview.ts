import { TransactionPreview, TransactionPreviewCreate } from "../../types/transactions";
import { Meta } from "../../types/shared";
import type { ClientConfig } from "../../client";
import { sdkRequest } from "../../client";

/**
 * Preview a transaction
 *
 * Previews a transaction without creating a transaction entity. Typically used for creating more advanced, dynamic pricing pages where users can build their own plans. Consider using [the preview prices operation](https://developer.paddle.com/api-reference/pricing-preview/preview-prices) for simpler pricing pages. You can provide location information when previewing a transaction. You must provide this if you want Paddle to calculate tax or [automatically localize prices](https://developer.paddle.com/build/products/offer-localized-pricing). You can provide one of: * `customer_ip_address`: Paddle fetches location using the IP address to calculate totals. * `address`: Paddle uses the country and ZIP code (where supplied) to calculate totals. * `customer_id`, `address_id`, `business_id`: Paddle uses existing customer data to calculate totals. Typically used for logged-in customers. When supplying items, you can exclude items from the total calculation using the `include_in_totals` boolean. By default, recurring items with trials are considered to have a zero charge when previewing. Set `ignore_trials` to `true` to ignore trial periods against prices for transaction preview calculations. If successful, your response includes the data you sent with a `details` object that includes totals for the supplied prices. Transaction previews don't create transactions, so no `id` is returned.
 */
export async function previewTransactionCreate(
  config: ClientConfig,
  body: TransactionPreviewCreate,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  /**
   * Represents a transaction entity when previewing transactions.
   */
  data: TransactionPreview;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  const _resp = await sdkRequest<{
    /**
     * Represents a transaction entity when previewing transactions.
     */
    data: TransactionPreview;
    /**
     * Information about this response.
     */
    meta: Meta;
  }>({
    method: "POST",
    path: `/transactions/preview`,
    operationId: "previewTransactionCreate",
    responseDecoder: "json",
    body,
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export class TransactionsPreviewNamespace {
  constructor(private readonly _config: ClientConfig) {}

  /**
   * Preview a transaction
   *
   * Previews a transaction without creating a transaction entity. Typically used for creating more advanced, dynamic pricing pages where users can build their own plans. Consider using [the preview prices operation](https://developer.paddle.com/api-reference/pricing-preview/preview-prices) for simpler pricing pages. You can provide location information when previewing a transaction. You must provide this if you want Paddle to calculate tax or [automatically localize prices](https://developer.paddle.com/build/products/offer-localized-pricing). You can provide one of: * `customer_ip_address`: Paddle fetches location using the IP address to calculate totals. * `address`: Paddle uses the country and ZIP code (where supplied) to calculate totals. * `customer_id`, `address_id`, `business_id`: Paddle uses existing customer data to calculate totals. Typically used for logged-in customers. When supplying items, you can exclude items from the total calculation using the `include_in_totals` boolean. By default, recurring items with trials are considered to have a zero charge when previewing. Set `ignore_trials` to `true` to ignore trial periods against prices for transaction preview calculations. If successful, your response includes the data you sent with a `details` object that includes totals for the supplied prices. Transaction previews don't create transactions, so no `id` is returned.
   */
  transactionCreate(
    body: TransactionPreviewCreate,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof previewTransactionCreate> {
    return previewTransactionCreate(this._config, body, requestOptions);
  }
}

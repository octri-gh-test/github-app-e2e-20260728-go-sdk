import {
  TransactionPricingPreviewRequest,
  TransactionPricingPreviewResponse,
} from "../types/pricing-preview";
import { Meta } from "../types/shared";
import type { ClientConfig } from "../client";
import { sdkRequest, toWire } from "../client";
import { validateItems } from "../validation";

export type PreviewPricesParams = TransactionPricingPreviewRequest;

/**
 * Preview prices
 *
 * Previews calculations for one or more prices. Typically used for building pricing pages. You can provide location information when previewing prices. You must provide this if you want Paddle to calculate tax or [automatically localize prices](https://developer.paddle.com/build/products/offer-localized-pricing). You can provide one of: * `customer_ip_address`: Paddle fetches location using the IP address to calculate totals. * `address`: Paddle uses the country and ZIP code (where supplied) to calculate totals. * `customer_id`, `address_id`, `business_id`: Paddle uses existing customer data to calculate totals. Typically used for logged-in customers. If successful, your response includes the data you sent with a `details` object that includes totals for the supplied prices. Each line item includes `formatted_unit_totals` and `formatted_totals` objects that return totals formatted for the country or region you're working with, including the currency symbol. You can work with the preview prices operation using the [`Paddle.PricePreview()`](https://developer.paddle.com/paddlejs/methods/paddle-pricepreview) method in Paddle.js. When working with `Paddle.PricePreview()`, request and response fields are `camelCase` rather than `snake_case`.
 *
 * @param items - List of items to preview price calculations for.
 * @param customerId - Paddle ID of the customer that this preview is for,
 *   prefixed with `ctm_`.
 * @param addressId - Paddle ID of the address that this preview is for, prefixed
 *   with `add_`. Send one of `address_id`, `customer_ip_address`, or the `address`
 *   object when previewing.
 * @param businessId - Paddle ID of the business that this preview is for,
 *   prefixed with `biz_`.
 * @param currencyCode - Supported three-letter ISO 4217 currency code.
 * @param discountId - Paddle ID of the discount applied to this preview,
 *   prefixed with `dsc_`.
 * @param address - Address for this preview. Send one of `address_id`,
 *   `customer_ip_address`, or the `address` object when previewing.
 * @param customerIpAddress - IP address for this transaction preview. Send one
 *   of `address_id`, `customer_ip_address`, or the `address` object when
 *   previewing.
 */
export async function previewPrices(
  config: ClientConfig,
  {
    items,
    customerId,
    addressId,
    businessId,
    currencyCode,
    discountId,
    address,
    customerIpAddress,
  }: PreviewPricesParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  data: TransactionPricingPreviewResponse;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  validateItems("items", items, { min: 1, max: 100 });

  const _resp = await sdkRequest<{
    data: TransactionPricingPreviewResponse;
    /**
     * Information about this response.
     */
    meta: Meta;
  }>({
    method: "POST",
    path: `/pricing-preview`,
    operationId: "previewPrices",
    responseDecoder: "json",
    body: {
      items: toWire(items, "TransactionPricingPreviewItem"),
      customer_id: customerId,
      address_id: addressId,
      business_id: businessId,
      currency_code: currencyCode,
      discount_id: discountId,
      address: toWire(address, "AddressPreview"),
      customer_ip_address: customerIpAddress,
    },
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export class PricingPreviewNamespace {
  constructor(private readonly _config: ClientConfig) {}

  /**
   * Preview prices
   *
   * Previews calculations for one or more prices. Typically used for building pricing pages. You can provide location information when previewing prices. You must provide this if you want Paddle to calculate tax or [automatically localize prices](https://developer.paddle.com/build/products/offer-localized-pricing). You can provide one of: * `customer_ip_address`: Paddle fetches location using the IP address to calculate totals. * `address`: Paddle uses the country and ZIP code (where supplied) to calculate totals. * `customer_id`, `address_id`, `business_id`: Paddle uses existing customer data to calculate totals. Typically used for logged-in customers. If successful, your response includes the data you sent with a `details` object that includes totals for the supplied prices. Each line item includes `formatted_unit_totals` and `formatted_totals` objects that return totals formatted for the country or region you're working with, including the currency symbol. You can work with the preview prices operation using the [`Paddle.PricePreview()`](https://developer.paddle.com/paddlejs/methods/paddle-pricepreview) method in Paddle.js. When working with `Paddle.PricePreview()`, request and response fields are `camelCase` rather than `snake_case`.
   */
  previewPrices(
    params: PreviewPricesParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof previewPrices> {
    return previewPrices(this._config, params, requestOptions);
  }
}

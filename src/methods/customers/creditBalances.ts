import { CreditBalance } from "../../types/customers";
import { Meta } from "../../types/shared";
import { CustomerId } from "../../types/shared-customer";
import type { ClientConfig } from "../../client";
import { encodePathSegment, queryValue, sdkRequest } from "../../client";
import { validatePattern } from "../../validation";

export interface ListCreditBalancesParams {
  customerId: CustomerId;
  currencyCode?: string[];
}

/**
 * List credit balances for a customer
 *
 * Returns a list of credit balances for each currency for a customer. Each balance has three totals: * `available`: total available to use. * `reserved`: total temporarily reserved for billed transactions. * `used`: total amount of credit used. Credit is added to the `available` total initially. When used, it moves to the `used` total. The `reserved` total is used when a credit balance is applied to a transaction that's marked as `billed`, like when working with an issued invoice. It's not available for other transactions at this point, but isn't considered `used` until the transaction is completed. If a `billed` transaction is `canceled`, any reserved credit moves back to `available`. Credit balances are created automatically by Paddle when you take an action that results in Paddle creating a credit for a customer, like making prorated changes to a subscription. An empty `data` array is returned where a customer has no credit balances. The response is not paginated.
 *
 * @param customerId - Paddle ID of the customer entity to work with.
 * @param currencyCode - Return entities that match the currency code. Use a
 *   comma-separated list to specify multiple currency codes.
 */
export async function listCreditBalances(
  config: ClientConfig,
  { customerId, currencyCode }: ListCreditBalancesParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  data: CreditBalance[];
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  validatePattern("customer_id", customerId, "^ctm_[a-z\\d]{26}$");

  const _resp = await sdkRequest<{
    data: CreditBalance[];
    /**
     * Information about this response.
     */
    meta: Meta;
  }>({
    method: "GET",
    path: `/customers/${encodePathSegment(customerId)}/credit-balances`,
    operationId: "listCreditBalances",
    responseDecoder: "json",
    query: {
      currency_code: queryValue(currencyCode, "form", false),
    },
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export class CustomersCreditBalancesNamespace {
  constructor(private readonly _config: ClientConfig) {}

  /**
   * List credit balances for a customer
   *
   * Returns a list of credit balances for each currency for a customer. Each balance has three totals: * `available`: total available to use. * `reserved`: total temporarily reserved for billed transactions. * `used`: total amount of credit used. Credit is added to the `available` total initially. When used, it moves to the `used` total. The `reserved` total is used when a credit balance is applied to a transaction that's marked as `billed`, like when working with an issued invoice. It's not available for other transactions at this point, but isn't considered `used` until the transaction is completed. If a `billed` transaction is `canceled`, any reserved credit moves back to `available`. Credit balances are created automatically by Paddle when you take an action that results in Paddle creating a credit for a customer, like making prorated changes to a subscription. An empty `data` array is returned where a customer has no credit balances. The response is not paginated.
   */
  list(
    params: ListCreditBalancesParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof listCreditBalances> {
    return listCreditBalances(this._config, params, requestOptions);
  }
}

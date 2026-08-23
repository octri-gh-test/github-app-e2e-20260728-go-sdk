import { SubscriptionTransactionIncludes } from "../../types/subscriptions-subscription";
import { Meta } from "../../types/shared";
import type { ClientConfig } from "../../client";
import { encodePathSegment, sdkRequest } from "../../client";

export interface GetSubscriptionUpdatePaymentMethodTransactionParams {
  subscriptionId: string;
}

/**
 * Get a transaction to update payment method
 *
 * Returns a transaction that you can pass to a checkout to let customers update their payment details. Only for subscriptions where `collection_mode` is `automatic`. The transaction returned depends on the status of the related subscription: * Where a subscription is `past_due`, it returns the most recent `past_due` transaction. * Where a subscription is `active`, it creates a new zero amount transaction for the items on a subscription. You can use the returned `checkout.url`, or pass the returned transaction ID to Paddle.js to open a checkout to present customers with a way of updating their payment details. The `customer`, `address`, `business`, `discount`, `adjustments` and `adjustments_totals` properties are only returned in the response if the API key has read permissions for those related entities.
 *
 * @param subscriptionId - Paddle ID of the subscription entity to work with.
 */
export async function getSubscriptionUpdatePaymentMethodTransaction(
  config: ClientConfig,
  { subscriptionId }: GetSubscriptionUpdatePaymentMethodTransactionParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  /**
   * Subscription transaction with includes
   */
  data: SubscriptionTransactionIncludes;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  const _resp = await sdkRequest<{
    /**
     * Subscription transaction with includes
     */
    data: SubscriptionTransactionIncludes;
    /**
     * Information about this response.
     */
    meta: Meta;
  }>({
    method: "GET",
    path: `/subscriptions/${encodePathSegment(subscriptionId)}/update-payment-method-transaction`,
    operationId: "getSubscriptionUpdatePaymentMethodTransaction",
    responseDecoder: "json",
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export class SubscriptionsUpdatePaymentMethodTransactionNamespace {
  constructor(private readonly _config: ClientConfig) {}

  /**
   * Get a transaction to update payment method
   *
   * Returns a transaction that you can pass to a checkout to let customers update their payment details. Only for subscriptions where `collection_mode` is `automatic`. The transaction returned depends on the status of the related subscription: * Where a subscription is `past_due`, it returns the most recent `past_due` transaction. * Where a subscription is `active`, it creates a new zero amount transaction for the items on a subscription. You can use the returned `checkout.url`, or pass the returned transaction ID to Paddle.js to open a checkout to present customers with a way of updating their payment details. The `customer`, `address`, `business`, `discount`, `adjustments` and `adjustments_totals` properties are only returned in the response if the API key has read permissions for those related entities.
   */
  getSubscription(
    params: GetSubscriptionUpdatePaymentMethodTransactionParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof getSubscriptionUpdatePaymentMethodTransaction> {
    return getSubscriptionUpdatePaymentMethodTransaction(this._config, params, requestOptions);
  }
}

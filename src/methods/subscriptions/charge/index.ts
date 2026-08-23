import { SubscriptionCharge } from "../../../types/subscriptions-subscription-charge";
import { Subscription } from "../../../types/subscriptions-subscription";
import { Meta } from "../../../types/shared";
import type { ClientConfig } from "../../../client";
import { encodePathSegment, sdkRequest } from "../../../client";
import { validateItems } from "../../../validation";

export type CreateSubscriptionChargeParams = SubscriptionCharge & {
  subscriptionId: string;
};

/**
 * Create a one-time charge for a subscription
 *
 * Creates a new one-time charge for a subscription. Use to bill non-recurring items to a subscription. Non-recurring items are price entities where the `billing_cycle` is `null`. If successful, Paddle responds with the updated subscription entity. However, one-time charges aren't held against the subscription entity, so the charges billed aren't returned in the response. Once created, to get details of a one-time charge: * When created with `effective_from` as `next_billing_period`, get the subscription the charge was billed to and use the `include` query parameter with the `next_transaction` value. * When created with `effective_from` as `immediately`, list transactions and use the `subscription_id` query parameter with the subscription ID of the subscription the charge was billed to. When an update results in an immediate charge, responses may take longer than usual while a payment attempt is processed.
 *
 * @param subscriptionId - Paddle ID of the subscription entity to work with.
 * @param effectiveFrom - When one-time charges should be billed.
 * @param items - List of one-time charges to bill for. Only prices where the
 *   `billing_cycle` is `null` may be added. You can charge for items that you've
 *   added to your catalog by passing the Paddle ID of an existing price entity, or
 *   you can charge for non-catalog items by passing a price object. Non-catalog
 *   items can be for existing products, or you can pass a product object as part
 *   of your price to charge for a non-catalog product.
 * @param onPaymentFailure - Optional API value serialized in the
 *   `on_payment_failure` wire field.
 */
export async function createSubscriptionCharge(
  config: ClientConfig,
  { subscriptionId, effectiveFrom, items, onPaymentFailure }: CreateSubscriptionChargeParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  /**
   * Represents a subscription entity.
   */
  data: Subscription;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  validateItems("items", items, { min: 1, max: 100 });

  const _resp = await sdkRequest<{
    /**
     * Represents a subscription entity.
     */
    data: Subscription;
    /**
     * Information about this response.
     */
    meta: Meta;
  }>({
    method: "POST",
    path: `/subscriptions/${encodePathSegment(subscriptionId)}/charge`,
    operationId: "createSubscriptionCharge",
    responseDecoder: "json",
    body: {
      effective_from: effectiveFrom,
      items,
      on_payment_failure: onPaymentFailure,
    },
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export * from "./preview";
import { SubscriptionsChargePreviewNamespace } from "./preview";

export class SubscriptionsChargeNamespace {
  readonly preview: SubscriptionsChargePreviewNamespace;

  constructor(private readonly _config: ClientConfig) {
    this.preview = new SubscriptionsChargePreviewNamespace(this._config);
  }

  /**
   * Create a one-time charge for a subscription
   *
   * Creates a new one-time charge for a subscription. Use to bill non-recurring items to a subscription. Non-recurring items are price entities where the `billing_cycle` is `null`. If successful, Paddle responds with the updated subscription entity. However, one-time charges aren't held against the subscription entity, so the charges billed aren't returned in the response. Once created, to get details of a one-time charge: * When created with `effective_from` as `next_billing_period`, get the subscription the charge was billed to and use the `include` query parameter with the `next_transaction` value. * When created with `effective_from` as `immediately`, list transactions and use the `subscription_id` query parameter with the subscription ID of the subscription the charge was billed to. When an update results in an immediate charge, responses may take longer than usual while a payment attempt is processed.
   */
  createSubscription(
    params: CreateSubscriptionChargeParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof createSubscriptionCharge> {
    return createSubscriptionCharge(this._config, params, requestOptions);
  }
}

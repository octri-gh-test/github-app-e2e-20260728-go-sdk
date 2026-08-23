import { Subscription } from "../../types/subscriptions-subscription";
import { Meta } from "../../types/shared";
import type { ClientConfig } from "../../client";
import { encodePathSegment, sdkRequest } from "../../client";

export interface ActivateSubscriptionParams {
  subscriptionId: string;
}

/**
 * Activate a trialing subscription
 *
 * Activates a trialing subscription using its ID. Only automatically-collected subscriptions where the status is `trialing` can be activated. On activation, Paddle bills for a subscription immediately. Subscription billing dates are recalculated based on the activation date (the time the activation request is made). If successful, Paddle returns a copy of the updated subscription entity. The subscription status is `active`, and billing dates are updated to reflect the activation date. This operation results in an immediate charge, so responses may take longer than usual while a payment attempt is processed.
 *
 * @param subscriptionId - Paddle ID of the subscription entity to work with.
 */
export async function activateSubscription(
  config: ClientConfig,
  { subscriptionId }: ActivateSubscriptionParams,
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
    path: `/subscriptions/${encodePathSegment(subscriptionId)}/activate`,
    operationId: "activateSubscription",
    responseDecoder: "json",
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export class SubscriptionsActivateNamespace {
  constructor(private readonly _config: ClientConfig) {}

  /**
   * Activate a trialing subscription
   *
   * Activates a trialing subscription using its ID. Only automatically-collected subscriptions where the status is `trialing` can be activated. On activation, Paddle bills for a subscription immediately. Subscription billing dates are recalculated based on the activation date (the time the activation request is made). If successful, Paddle returns a copy of the updated subscription entity. The subscription status is `active`, and billing dates are updated to reflect the activation date. This operation results in an immediate charge, so responses may take longer than usual while a payment attempt is processed.
   */
  subscription(
    params: ActivateSubscriptionParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof activateSubscription> {
    return activateSubscription(this._config, params, requestOptions);
  }
}

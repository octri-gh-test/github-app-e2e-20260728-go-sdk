import { Subscription, SubscriptionCancel } from "../../types/subscriptions-subscription";
import { Meta } from "../../types/shared";
import { sdkRequest } from "../../client";

export type CancelSubscriptionParams = SubscriptionCancel & {
  subscriptionId: string;
};

/**
 * Cancel a subscription
 *
 * Cancels a subscription using its ID. By default, active subscriptions are
 * canceled at the end of the billing period. When you send a request to cancel,
 * Paddle creates a `scheduled_change` against the subscription entity to say that
 * it should cancel at the end of the current billing period. Its `status` remains
 * `active` until after the effective date of the scheduled change, at which point
 * it changes to `canceled`. You can cancel a subscription right away by including
 * `effective_from` in your request, setting the value to `immediately`. If
 * successful, your response includes a copy of the updated subscription entity
 * with the `status` of `canceled`. Canceling immediately is the default behavior
 * for paused subscriptions. You can't reinstate a canceled subscription.
 *
 * @param subscriptionId - Paddle ID of the subscription entity to work with.
 */
export async function cancelSubscription({ subscriptionId, effectiveFrom }: CancelSubscriptionParams): Promise<{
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
    path: `/subscriptions/${encodeURIComponent(String(subscriptionId))}/cancel`,
    operationId: "cancelSubscription",
    body: {
      effective_from: effectiveFrom,
    },
  });
  return _resp.data;
}

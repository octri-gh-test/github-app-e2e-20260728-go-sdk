import { SubscriptionResume } from "../../types/subscriptions-subscription-resume";
import { Subscription } from "../../types/subscriptions-subscription";
import { Meta } from "../../types/shared";
import type { ClientConfig } from "../../client";
import { encodePathSegment, sdkRequest } from "../../client";

export interface ResumeSubscriptionParams {
  subscriptionId: string;
  body: SubscriptionResume;
}

/**
 * Resume a paused subscription
 *
 * Resumes a paused subscription using its ID. Only `paused` subscriptions can be resumed. If an `active` subscription has a scheduled change to pause in the future, use this operation to set or change the resume date. You can't resume a `canceled` subscription. On resume, Paddle bills for a subscription immediately by default. Subscription billing dates are recalculated based on the resume date. Use the `on_resume` field to change this behavior. If successful, Paddle returns a copy of the updated subscription entity: * When resuming a `paused` subscription immediately, the subscription status is `active`, and billing dates are updated to reflect the resume date. * When scheduling a `paused` subscription to resume on a date in the future, the subscription status is `paused`, and `scheduled_change.action` is `resume` with `scheduled_change.effective_at` set to the scheduled resume date. * When changing the resume date for an `active` subscription that's scheduled to pause, the subscription status remains `active`, and `scheduled_change.resume_at` is updated on the existing `pause` scheduled change. This operation may result in an immediate charge, so responses may take longer than usual while a payment attempt is processed.
 *
 * @param subscriptionId - Paddle ID of the subscription entity to work with.
 */
export async function resumeSubscription(
  config: ClientConfig,
  { subscriptionId, body }: ResumeSubscriptionParams,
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
    path: `/subscriptions/${encodePathSegment(subscriptionId)}/resume`,
    operationId: "resumeSubscription",
    responseDecoder: "json",
    body,
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export class SubscriptionsResumeNamespace {
  constructor(private readonly _config: ClientConfig) {}

  /**
   * Resume a paused subscription
   *
   * Resumes a paused subscription using its ID. Only `paused` subscriptions can be resumed. If an `active` subscription has a scheduled change to pause in the future, use this operation to set or change the resume date. You can't resume a `canceled` subscription. On resume, Paddle bills for a subscription immediately by default. Subscription billing dates are recalculated based on the resume date. Use the `on_resume` field to change this behavior. If successful, Paddle returns a copy of the updated subscription entity: * When resuming a `paused` subscription immediately, the subscription status is `active`, and billing dates are updated to reflect the resume date. * When scheduling a `paused` subscription to resume on a date in the future, the subscription status is `paused`, and `scheduled_change.action` is `resume` with `scheduled_change.effective_at` set to the scheduled resume date. * When changing the resume date for an `active` subscription that's scheduled to pause, the subscription status remains `active`, and `scheduled_change.resume_at` is updated on the existing `pause` scheduled change. This operation may result in an immediate charge, so responses may take longer than usual while a payment attempt is processed.
   */
  subscription(
    params: ResumeSubscriptionParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof resumeSubscription> {
    return resumeSubscription(this._config, params, requestOptions);
  }
}

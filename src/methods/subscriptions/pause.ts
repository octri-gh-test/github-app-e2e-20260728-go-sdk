import { Subscription, SubscriptionPause } from "../../types/subscriptions-subscription";
import { Meta } from "../../types/shared";
import type { ClientConfig } from "../../client";
import { encodePathSegment, sdkRequest } from "../../client";

export type PauseSubscriptionParams = SubscriptionPause & {
  subscriptionId: string;
};

/**
 * Pause a subscription
 *
 * Pauses a subscription using its ID. By default, subscriptions are paused at the end of the billing period. When you send a request to pause, Paddle creates a `scheduled_change` against the subscription entity to say that it should pause at the end of the current billing period. Its `status` remains `active` until after the effective date of the scheduled change, at which point it changes to `paused`. You can pause a subscription right away by including `effective_from` in your request, setting the value to `immediately`. If successful, your response includes a copy of the updated subscription entity with the `status` of `paused`. To set a resume date, include the `resume_at` field in your request. The subscription remains paused until the resume date, or until you send a resume request. Omit to create an open-ended pause. The subscription remains paused indefinitely, until you send a resume request.
 *
 * @param subscriptionId - Paddle ID of the subscription entity to work with.
 * @param effectiveFrom - Optional API value serialized in the `effective_from`
 *   wire field.
 * @param resumeAt - RFC 3339 datetime string of when the paused subscription
 *   should resume. Omit to pause indefinitely until resumed.
 * @param onResume - Optional API value serialized in the `on_resume` wire field.
 */
export async function pauseSubscription(
  config: ClientConfig,
  { subscriptionId, effectiveFrom, resumeAt, onResume }: PauseSubscriptionParams,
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
    path: `/subscriptions/${encodePathSegment(subscriptionId)}/pause`,
    operationId: "pauseSubscription",
    responseDecoder: "json",
    body: {
      effective_from: effectiveFrom,
      resume_at: resumeAt,
      on_resume: onResume,
    },
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export class SubscriptionsPauseNamespace {
  constructor(private readonly _config: ClientConfig) {}

  /**
   * Pause a subscription
   *
   * Pauses a subscription using its ID. By default, subscriptions are paused at the end of the billing period. When you send a request to pause, Paddle creates a `scheduled_change` against the subscription entity to say that it should pause at the end of the current billing period. Its `status` remains `active` until after the effective date of the scheduled change, at which point it changes to `paused`. You can pause a subscription right away by including `effective_from` in your request, setting the value to `immediately`. If successful, your response includes a copy of the updated subscription entity with the `status` of `paused`. To set a resume date, include the `resume_at` field in your request. The subscription remains paused until the resume date, or until you send a resume request. Omit to create an open-ended pause. The subscription remains paused indefinitely, until you send a resume request.
   */
  subscription(
    params: PauseSubscriptionParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof pauseSubscription> {
    return pauseSubscription(this._config, params, requestOptions);
  }
}

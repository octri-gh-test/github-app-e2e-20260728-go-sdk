import {
  SubscriptionHistory,
  SubscriptionHistoryActionQuery,
  SubscriptionHistoryActorTypeQuery,
  SubscriptionHistorySourceQuery,
} from "../../types/subscriptions-subscription-history";
import { SubscriptionHistoryReasonQuery } from "../../types/subscriptions-subscription-history-reason";
import { PaginatedMeta, SubscriptionId } from "../../types/shared";
import type { ClientConfig } from "../../client";
import { encodePathSegment, queryValue, sdkRequest, serializeHeaders } from "../../client";
import { validatePattern, validateRange } from "../../validation";

export interface ListSubscriptionHistoryParams {
  subscriptionId: SubscriptionId;
  action?: SubscriptionHistoryActionQuery[];
  source?: SubscriptionHistorySourceQuery[];
  actorType?: SubscriptionHistoryActorTypeQuery[];
  actorId?: string[];
  reason?: SubscriptionHistoryReasonQuery[];
  occurredAt?: string;
  after?: string;
  perPage?: number;
  orderBy?: string;
  skipCount?: string;
}

/**
 * List history for a subscription
 *
 * Returns a paginated list of history entries for a subscription. Use the query parameters to filter and page through results. Subscription history records the changes made to a subscription over its lifetime, so you can see what changed, when it happened, where it originated, and who made the change. Each change is a separate history entry, and some entries also include a reason. Paddle began recording subscription history on June 29, 2026. For subscriptions that existed before then, Paddle automatically creates `subscription_created` and `subscription_canceled` entries and attempts to infer details from the subscription's initial state. History entries are ordered by newest first by default (`occurred_at` in descending order).
 *
 * @param action - Return history entries that match the specified action. Use a
 *   comma-separated list to specify multiple action values.
 * @param source - Return history entries that match the specified source. Use a
 *   comma-separated list to specify multiple source values.
 * @param actorType - Return history entries that match the specified actor type.
 *   Use a comma-separated list to specify multiple actor type values.
 * @param actorId - Return history entries that match the specified actor ID. Use
 *   a comma-separated list to specify multiple actor ID values. Only applicable if
 *   `actor_type` is also selected.
 * @param reason - Return history entries that match the specified reason. Use a
 *   comma-separated list to specify multiple reason values.
 * @param occurredAt - Return entities that occurred at a specific time. Use
 *   `[LTE]` (less than or equal to) or `[GTE]` (greater than or equal to)
 *   operators with an RFC 3339 datetime string. For example,
 *   `occurred_at[LTE]=2023-04-18T17:03:26` or
 *   `occurred_at[GTE]=2023-04-18T17:03:26`.
 * @param after - Return entities after the specified Paddle ID when working with
 *   paginated endpoints. Used in the `meta.pagination.next` URL in responses for
 *   list operations.
 * @param perPage - Set how many entities are returned per page. Paddle returns
 *   the maximum number of results if a number greater than the maximum is
 *   requested. Check `meta.pagination.per_page` in the response to see how many
 *   were returned. Default: `50`; Maximum: `200`.
 * @param orderBy - Order returned entities by the specified field and direction
 *   (`[ASC]` or `[DESC]`). For example, `?order_by=occurred_at[DESC]`. Valid
 *   fields for ordering: `occurred_at`.
 * @param skipCount - Set to `true` to skip the count query on list operations.
 *   When set, `meta.pagination.estimated_total` returns `-1` instead of an exact
 *   count.
 */
export async function listSubscriptionHistory(
  config: ClientConfig,
  {
    subscriptionId,
    action,
    source,
    actorType,
    actorId,
    reason,
    occurredAt,
    after,
    perPage,
    orderBy,
    skipCount,
  }: ListSubscriptionHistoryParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  data: SubscriptionHistory[];
  /**
   * Information about this response.
   */
  meta: PaginatedMeta;
}> {
  validatePattern("subscription_id", subscriptionId, "^sub_[a-z\\d]{26}$");

  if (perPage != null) {
    validateRange("per_page", perPage, { max: 200 });
  }

  const _resp = await sdkRequest<{
    data: SubscriptionHistory[];
    /**
     * Information about this response.
     */
    meta: PaginatedMeta;
  }>({
    method: "GET",
    path: `/subscriptions/${encodePathSegment(subscriptionId)}/history`,
    operationId: "listSubscriptionHistory",
    responseDecoder: "json",
    query: {
      action: queryValue(action, "form", false),
      source: queryValue(source, "form", false),
      actor_type: queryValue(actorType, "form", false),
      actor_id: queryValue(actorId, "form", false),
      reason: queryValue(reason, "form", false),
      occurred_at: queryValue(occurredAt, "form", false),
      after: queryValue(after, "form", false),
      per_page: queryValue(perPage, "form", false),
      order_by: queryValue(orderBy, "form", false),
    },
    headers: serializeHeaders({ "Skip-Count": skipCount }),
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export class SubscriptionsHistoryNamespace {
  constructor(private readonly _config: ClientConfig) {}

  /**
   * List history for a subscription
   *
   * Returns a paginated list of history entries for a subscription. Use the query parameters to filter and page through results. Subscription history records the changes made to a subscription over its lifetime, so you can see what changed, when it happened, where it originated, and who made the change. Each change is a separate history entry, and some entries also include a reason. Paddle began recording subscription history on June 29, 2026. For subscriptions that existed before then, Paddle automatically creates `subscription_created` and `subscription_canceled` entries and attempts to infer details from the subscription's initial state. History entries are ordered by newest first by default (`occurred_at` in descending order).
   */
  listSubscription(
    params: ListSubscriptionHistoryParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof listSubscriptionHistory> {
    return listSubscriptionHistory(this._config, params, requestOptions);
  }
}

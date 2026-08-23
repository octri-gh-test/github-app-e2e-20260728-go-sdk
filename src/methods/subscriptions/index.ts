import { CollectionModeQuery, ScheduledChangeActionQuery } from "../../types/subscriptions";
import { Subscription, SubscriptionIncludeEnum, SubscriptionIncludes, SubscriptionStatusQuery } from "../../types/subscriptions-subscription";
import { Meta, PaginatedMeta } from "../../types/shared";
import { SubscriptionUpdate } from "../../types/subscriptions-subscription-update";
import { sdkRequest } from "../../client";
import { validateEnum, validateItems, validateRange } from "../../validation";

export interface ListSubscriptionsParams {
  id?: string[];
  after?: string;
  perPage?: number;
  addressId?: string[];
  collectionMode?: CollectionModeQuery;
  customerId?: string[];
  orderBy?: string;
  priceId?: string[];
  scheduledChangeAction?: ScheduledChangeActionQuery[];
  nextBilledAt?: string[] | null;
  status?: SubscriptionStatusQuery[];
}

/**
 * List subscriptions
 *
 * Returns a paginated list of subscriptions. Use the query parameters to page
 * through results.
 *
 * @param id - Return only the IDs specified. Use a comma-separated list to get
 *   multiple entities.
 * @param after - Return entities after the specified Paddle ID when working with
 *   paginated endpoints. Used in the `meta.pagination.next` URL in responses for
 *   list operations.
 * @param perPage - Set how many entities are returned per page. Paddle returns
 *   the maximum number of results if a number greater than the maximum is
 *   requested. Check `meta.pagination.per_page` in the response to see how many
 *   were returned. Default: `50`; Maximum: `200`.
 * @param addressId - Return entities related to the specified address. Use a
 *   comma-separated list to specify multiple address IDs.
 * @param collectionMode - Return entities that match the specified collection
 *   mode.
 * @param customerId - Return entities related to the specified customer. Use a
 *   comma-separated list to specify multiple customer IDs.
 * @param orderBy - Order returned entities by the specified field and direction
 *   (`[ASC]` or `[DESC]`). For example, `?order_by=id[ASC]`. Valid fields for
 *   ordering: `id`.
 * @param priceId - Return entities related to the specified price. Use a
 *   comma-separated list to specify multiple price IDs.
 * @param scheduledChangeAction - Return subscriptions that have a scheduled
 *   change. Use a comma-separated list to specify multiple scheduled change
 *   actions.
 * @param nextBilledAt - Return entities next billed at a specific time. Pass
 *   `null` to return entities with no next billing date.
 * @param status - Return entities that match the specified status. Use a
 *   comma-separated list to specify multiple status values.
 */
export async function listSubscriptions({ id, after, perPage, addressId, collectionMode, customerId, orderBy, priceId, scheduledChangeAction, nextBilledAt, status }: ListSubscriptionsParams): Promise<{
  data: Subscription[];
  /**
   * Information about this response.
   */
  meta: PaginatedMeta;
}> {
  if (perPage != null) {
    validateRange("per_page", perPage, { max: 200 });
  }

  if (collectionMode != null) {
    validateEnum("collection_mode", collectionMode, ["automatic", "manual"] as const);
  }

  const _resp = await sdkRequest<{
  data: Subscription[];
  /**
   * Information about this response.
   */
  meta: PaginatedMeta;
}>({
    method: "GET",
    path: `/subscriptions`,
    operationId: "listSubscriptions",
    query: {
      "id": id,
      "after": after,
      "per_page": perPage,
      "address_id": addressId,
      "collection_mode": collectionMode,
      "customer_id": customerId,
      "order_by": orderBy,
      "price_id": priceId,
      "scheduled_change_action": scheduledChangeAction,
      "next_billed_at": nextBilledAt,
      "status": status,
    },
  });
  return _resp.data;
}

export interface GetSubscriptionParams {
  subscriptionId: string;
  include?: SubscriptionIncludeEnum[];
}

/**
 * Get a subscription
 *
 * Returns a subscription using its ID. Use the `include` parameter to include
 * transaction information in the response.
 *
 * @param subscriptionId - Paddle ID of the subscription entity to work with.
 * @param include - Include related entities in the response. Use a
 *   comma-separated list to specify multiple entities.
 */
export async function getSubscription({ subscriptionId, include }: GetSubscriptionParams): Promise<{
  /**
   * Represents a subscription entity with included entities.
   */
  data: SubscriptionIncludes;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  const _resp = await sdkRequest<{
  /**
   * Represents a subscription entity with included entities.
   */
  data: SubscriptionIncludes;
  /**
   * Information about this response.
   */
  meta: Meta;
}>({
    method: "GET",
    path: `/subscriptions/${encodeURIComponent(String(subscriptionId))}`,
    operationId: "getSubscription",
    query: {
      "include": include,
    },
  });
  return _resp.data;
}

export type UpdateSubscriptionParams = SubscriptionUpdate & {
  subscriptionId: string;
};

/**
 * Update a subscription
 *
 * Updates a subscription using its ID. When making changes to items or the next
 * billing date for a subscription, you must include the `proration_billing_mode`
 * field to tell Paddle how to bill for those changes. Send the complete list of
 * items that you'd like to be on a subscription — including existing items. If you
 * omit items, they're removed from the subscription. For each item, send
 * `price_id` and `quantity`. Paddle responds with the full price object for each
 * price. If you're updating an existing item, you can omit the `quantity` if you
 * don't want to update it. If successful, your response includes a copy of the
 * updated subscription entity. When an update results in an immediate charge,
 * responses may take longer than usual while a payment attempt is processed.
 *
 * @param subscriptionId - Paddle ID of the subscription entity to work with.
 * @param customerId - Paddle ID of the customer that this subscription is for,
 *   prefixed with `ctm_`. Include to change the customer for a subscription.
 * @param addressId - Paddle ID of the address that this subscription is for,
 *   prefixed with `add_`. Include to change the address for a subscription.
 * @param businessId - Paddle ID of the business that this subscription is for,
 *   prefixed with `biz_`. Include to change the business for a subscription.
 * @param currencyCode - Supported three-letter ISO 4217 currency code. Include
 *   to change the currency that a subscription bills in. When changing
 *   `collection_mode` to `manual`, you may need to change currency code to `USD`,
 *   `EUR`, or `GBP`.
 * @param nextBilledAt - RFC 3339 datetime string of when this subscription is
 *   next scheduled to be billed. Include to change the next billing date.
 * @param discount - Details of the discount applied to this subscription.
 *   Include to add a discount to a subscription. `null` to remove a discount.
 * @param collectionMode - How payment is collected for transactions created for
 *   this subscription. `automatic` for checkout, `manual` for invoices.
 * @param billingDetails - Details for invoicing. Required if `collection_mode`
 *   is `manual`. `null` if changing `collection_mode` to `automatic`.
 * @param scheduledChange - Change that's scheduled to be applied to a
 *   subscription. When updating, you may only set to `null` to remove a scheduled
 *   change. Use the pause subscription, cancel subscription, and resume
 *   subscription operations to create scheduled changes.
 * @param items - List of items on this subscription. Only recurring items may be
 *   added. Send the complete list of items that should be on this subscription,
 *   including existing items to retain.
 * @param customData - Your own structured key-value data.
 * @param prorationBillingMode - How Paddle should handle proration calculation
 *   for changes made to a subscription or its items. Required when making changes
 *   that impact billing. For automatically-collected subscriptions, responses may
 *   take longer than usual if a proration billing mode that collects for payment
 *   immediately is used.
 */
export async function updateSubscription({ subscriptionId, customerId, addressId, businessId, currencyCode, nextBilledAt, discount, collectionMode, billingDetails, scheduledChange, items, customData, prorationBillingMode, onPaymentFailure }: UpdateSubscriptionParams): Promise<{
  /**
   * Represents a subscription entity.
   */
  data: Subscription;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  if (items != null) {
    validateItems("items", items, { min: 1, max: 100 });
  }

  if (prorationBillingMode != null) {
    validateEnum("proration_billing_mode", prorationBillingMode, ["prorated_immediately", "prorated_next_billing_period", "full_immediately", "full_next_billing_period", "do_not_bill"] as const);
  }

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
    method: "PATCH",
    path: `/subscriptions/${encodeURIComponent(String(subscriptionId))}`,
    operationId: "updateSubscription",
    body: {
      customer_id: customerId,
      address_id: addressId,
      business_id: businessId,
      currency_code: currencyCode,
      next_billed_at: nextBilledAt,
      discount,
      collection_mode: collectionMode,
      billing_details: billingDetails,
      scheduled_change: scheduledChange,
      items,
      custom_data: customData,
      proration_billing_mode: prorationBillingMode,
      on_payment_failure: onPaymentFailure,
    },
  });
  return _resp.data;
}

export * from "./history";
export * from "./cancel";
export * from "./pause";
export * from "./resume";
export * from "./activate";
export * from "./updatePaymentMethodTransaction";
export * from "./preview";
export * from "./charge";
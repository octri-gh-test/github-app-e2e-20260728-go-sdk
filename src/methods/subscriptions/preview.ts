import { SubscriptionUpdate } from "../../types/subscriptions-subscription-update";
import { SubscriptionPreview } from "../../types/subscriptions-subscription";
import { Meta } from "../../types/shared";
import type { ClientConfig } from "../../client";
import { encodePathSegment, sdkRequest, toWire } from "../../client";
import { validateItems } from "../../validation";

export type PreviewSubscriptionUpdateParams = SubscriptionUpdate & {
  subscriptionId: string;
};

/**
 * Preview an update to a subscription
 *
 * Previews an update for a subscription without applying those changes. Typically used for previewing proration before making changes to a subscription. If successful, your response includes `immediate_transaction`, `next_transaction`, and `recurring_transaction_details` so you can see expected transactions for the changes. The `update_summary` object contains details of prorated credits and charges created, along with the overall result of the update.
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
 * @param onPaymentFailure - Optional API value serialized in the
 *   `on_payment_failure` wire field.
 */
export async function previewSubscriptionUpdate(
  config: ClientConfig,
  {
    subscriptionId,
    customerId,
    addressId,
    businessId,
    currencyCode,
    nextBilledAt,
    discount,
    collectionMode,
    billingDetails,
    scheduledChange,
    items,
    customData,
    prorationBillingMode,
    onPaymentFailure,
  }: PreviewSubscriptionUpdateParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  /**
   * Represents a subscription preview when previewing a subscription.
   */
  data: SubscriptionPreview;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  if (items != null) {
    validateItems("items", items, { min: 1, max: 100 });
  }

  const _resp = await sdkRequest<{
    /**
     * Represents a subscription preview when previewing a subscription.
     */
    data: SubscriptionPreview;
    /**
     * Information about this response.
     */
    meta: Meta;
  }>({
    method: "PATCH",
    path: `/subscriptions/${encodePathSegment(subscriptionId)}/preview`,
    operationId: "previewSubscriptionUpdate",
    responseDecoder: "json",
    body: {
      customer_id: customerId,
      address_id: addressId,
      business_id: businessId,
      currency_code: currencyCode,
      next_billed_at: nextBilledAt,
      discount: toWire(discount, "SubscriptionUpdateDiscount"),
      collection_mode: collectionMode,
      billing_details: toWire(billingDetails, "BillingDetailsUpdate"),
      scheduled_change: scheduledChange,
      items,
      custom_data: customData,
      proration_billing_mode: prorationBillingMode,
      on_payment_failure: onPaymentFailure,
    },
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export class SubscriptionsPreviewNamespace {
  constructor(private readonly _config: ClientConfig) {}

  /**
   * Preview an update to a subscription
   *
   * Previews an update for a subscription without applying those changes. Typically used for previewing proration before making changes to a subscription. If successful, your response includes `immediate_transaction`, `next_transaction`, and `recurring_transaction_details` so you can see expected transactions for the changes. The `update_summary` object contains details of prorated credits and charges created, along with the overall result of the update.
   */
  subscriptionUpdate(
    params: PreviewSubscriptionUpdateParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof previewSubscriptionUpdate> {
    return previewSubscriptionUpdate(this._config, params, requestOptions);
  }
}

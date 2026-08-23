import { SubscriptionCharge } from "../../../types/subscriptions-subscription-charge";
import { SubscriptionPreview } from "../../../types/subscriptions-subscription";
import { Meta } from "../../../types/shared";
export type PreviewSubscriptionChargeParams = SubscriptionCharge & {
    subscriptionId: string;
};
/**
 * Preview a one-time charge for a subscription
 *
 * Previews creating a one-time charge for a subscription without billing that
 * charge. Typically used for previewing calculations before making changes to a
 * subscription. One-time charges are non-recurring items. These are price entities
 * where the `billing_cycle` is `null`. If successful, your response includes
 * `immediate_transaction`, `next_transaction`, and `recurring_transaction_details`
 * so you can see expected transactions for the changes.
 *
 * @param subscriptionId - Paddle ID of the subscription entity to work with.
 * @param effectiveFrom - When one-time charges should be billed.
 * @param items - List of one-time charges to bill for. Only prices where the
 *   `billing_cycle` is `null` may be added. You can charge for items that you've
 *   added to your catalog by passing the Paddle ID of an existing price entity, or
 *   you can charge for non-catalog items by passing a price object. Non-catalog
 *   items can be for existing products, or you can pass a product object as part
 *   of your price to charge for a non-catalog product.
 */
export declare function previewSubscriptionCharge({ subscriptionId, effectiveFrom, items, onPaymentFailure }: PreviewSubscriptionChargeParams): Promise<{
    /**
     * Represents a subscription preview when previewing a subscription.
     */
    data: SubscriptionPreview;
    /**
     * Information about this response.
     */
    meta: Meta;
}>;

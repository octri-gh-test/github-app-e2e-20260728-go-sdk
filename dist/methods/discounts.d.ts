import { DiscountCreate, DiscountIncludeEnum, DiscountIncludes, DiscountModeQueryEnum, DiscountStatusQueryEnum, DiscountUpdate } from "../types/discounts";
import { Meta, PaginatedMeta } from "../types/shared";
import { Discount } from "../types/shared-discount";
export interface ListDiscountsParams {
    id?: string[];
    after?: string;
    perPage?: number;
    include?: DiscountIncludeEnum[];
    code?: string[];
    orderBy?: string;
    status?: DiscountStatusQueryEnum[];
    mode?: DiscountModeQueryEnum;
    discountGroupId?: string[];
}
/**
 * List discounts
 *
 * Returns a paginated list of discounts. Use the query parameters to page through
 * results. By default, Paddle returns discounts that are `active`. Use the
 * `status` query parameter to return discounts that are archived or expired.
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
 * @param include - Include related entities in the response. Use a
 *   comma-separated list to specify multiple entities.
 * @param code - Return entities that match the discount code. Use a
 *   comma-separated list to specify multiple discount codes.
 * @param orderBy - Order returned entities by the specified field and direction
 *   (`[ASC]` or `[DESC]`). For example, `?order_by=id[ASC]`. Valid fields for
 *   ordering: `created_at` and `id`.
 * @param status - Return entities that match the specified status. Use a
 *   comma-separated list to specify multiple status values.
 * @param mode - Return entities that match the specified mode.
 * @param discountGroupId - Return entities related to the specified discount
 *   group. Use a comma-separated list to specify multiple discount group IDs.
 */
export declare function listDiscounts({ id, after, perPage, include, code, orderBy, status, mode, discountGroupId }: ListDiscountsParams): Promise<{
    data: DiscountIncludes[];
    /**
     * Information about this response.
     */
    meta: PaginatedMeta;
}>;
export type CreateDiscountParams = DiscountCreate & {};
/**
 * Create a discount
 *
 * Creates a new discount. If successful, your response includes a copy of the new
 * discount entity.
 *
 * @param description - Short description for this discount for your reference.
 *   Not shown to customers.
 * @param type_ - Type of discount. Determines how this discount impacts the
 *   checkout or transaction total.
 * @param amount - Amount to discount by. For `percentage` discounts, must be an
 *   amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts,
 *   amount in the lowest denomination for a currency.
 * @param enabledForCheckout - Whether this discount can be redeemed by customers
 *   at checkout (`true`) or not (`false`).
 * @param code - Unique code that customers can use to redeem this discount at
 *   checkout. Use letters and numbers only, up to 32 characters. Not
 *   case-sensitive. If omitted and `enabled_for_checkout` is `true`, Paddle
 *   generates a random 10-character code.
 * @param mode - Discount mode. Standard discounts are considered part of your
 *   catalog and are shown in the Paddle dashboard. If omitted, defaults to
 *   `standard`.
 * @param currencyCode - Supported three-letter ISO 4217 currency code. Required
 *   where discount type is `flat` or `flat_per_seat`.
 * @param recur - Whether this discount applies for multiple subscription billing
 *   periods (`true`) or not (`false`). If omitted, defaults to `false`.
 * @param maximumRecurringIntervals - Number of subscription billing periods that
 *   this discount recurs for. Requires `recur`. `null` if this discount recurs
 *   forever. Subscription renewals, midcycle changes, and one-time charges billed
 *   to a subscription aren't considered a redemption. `times_used` is not
 *   incremented in these cases.
 * @param usageLimit - Maximum number of times this discount can be redeemed.
 *   This is an overall limit for this discount, rather than a per-customer limit.
 *   `null` if this discount can be redeemed an unlimited amount of times. Paddle
 *   counts a usage as a redemption on a checkout, transaction, or the initial
 *   application against a subscription. Transactions created for subscription
 *   renewals, midcycle changes, and one-time charges aren't considered a
 *   redemption.
 * @param restrictTo - Product or price IDs that this discount is for. When
 *   including a product ID, all prices for that product can be discounted. `null`
 *   if this discount applies to all products and prices.
 * @param expiresAt - RFC 3339 datetime string of when this discount expires.
 *   Discount can no longer be redeemed after this date has elapsed. `null` if this
 *   discount can be redeemed forever. Expired discounts can't be redeemed against
 *   transactions or checkouts, but can be applied when updating subscriptions.
 * @param customData - Your own structured key-value data.
 * @param timesUsed - How many times this discount has been redeemed.
 *   Automatically incremented by Paddle. Paddle counts a usage as a redemption on
 *   a checkout, transaction, or subscription. Transactions created for
 *   subscription renewals, midcycle changes, and one-time charges aren't
 *   considered a redemption.
 * @param discountGroupId - Paddle ID for the discount group related to this
 *   discount, prefixed with `dsg_`. `null` if not in a discount group.
 * @param importMeta - Import information for this entity. `null` if this entity
 *   is not imported.
 */
export declare function createDiscount({ description, type: type_, amount, id, status, enabledForCheckout, code, mode, currencyCode, recur, maximumRecurringIntervals, usageLimit, restrictTo, expiresAt, customData, timesUsed, createdAt, updatedAt, discountGroupId, importMeta }: CreateDiscountParams): Promise<{
    /**
     * Represents a discount entity.
     */
    data: Discount;
    /**
     * Information about this response.
     */
    meta: Meta;
}>;
export interface GetDiscountParams {
    discountId: string;
    include?: DiscountIncludeEnum[];
}
/**
 * Get a discount
 *
 * Returns a discount using its ID.
 *
 * @param discountId - Paddle ID of the discount entity to work with.
 * @param include - Include related entities in the response. Use a
 *   comma-separated list to specify multiple entities.
 */
export declare function getDiscount({ discountId, include }: GetDiscountParams): Promise<{
    /**
     * Represents a discount entity with included entities.
     */
    data: DiscountIncludes;
    /**
     * Information about this response.
     */
    meta: Meta;
}>;
export type UpdateDiscountParams = DiscountUpdate & {
    discountId: string;
};
/**
 * Update a discount
 *
 * Updates a discount using its ID. If successful, your response includes a copy of
 * the updated discount entity. To update a checkout recovery discount, configure
 * your checkout recovery settings in the dashboard.
 *
 * @param discountId - Paddle ID of the discount entity to work with.
 * @param status - Whether this entity can be used in Paddle.
 * @param description - Short description for this discount for your reference.
 *   Not shown to customers.
 * @param enabledForCheckout - Whether this discount can be redeemed by customers
 *   at checkout (`true`) or not (`false`).
 * @param code - Unique code that customers can use to redeem this discount at
 *   checkout. Not case-sensitive.
 * @param type_ - Type of discount. Determines how this discount impacts the
 *   checkout or transaction total.
 * @param mode - Discount mode. Standard discounts are considered part of your
 *   catalog and are shown in the Paddle dashboard.
 * @param amount - Amount to discount by. For `percentage` discounts, must be an
 *   amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts,
 *   amount in the lowest denomination for a currency.
 * @param currencyCode - Supported three-letter ISO 4217 currency code. Required
 *   where discount type is `flat` or `flat_per_seat`.
 * @param recur - Whether this discount applies for multiple subscription billing
 *   periods (`true`) or not (`false`).
 * @param maximumRecurringIntervals - Number of subscription billing periods that
 *   this discount recurs for. Requires `recur`. `null` if this discount recurs
 *   forever. Subscription renewals, midcycle changes, and one-time charges billed
 *   to a subscription aren't considered a redemption. `times_used` is not
 *   incremented in these cases.
 * @param usageLimit - Maximum number of times this discount can be redeemed.
 *   This is an overall limit for this discount, rather than a per-customer limit.
 *   `null` if this discount can be redeemed an unlimited amount of times. Paddle
 *   counts a usage as a redemption on a checkout, transaction, or the initial
 *   application against a subscription. Transactions created for subscription
 *   renewals, midcycle changes, and one-time charges aren't considered a
 *   redemption.
 * @param restrictTo - Product or price IDs that this discount is for. When
 *   including a product ID, all prices for that product can be discounted. `null`
 *   if this discount applies to all products and prices.
 * @param expiresAt - RFC 3339 datetime string of when this discount expires.
 *   Discount can no longer be redeemed after this date has elapsed. `null` if this
 *   discount can be redeemed forever. Expired discounts can't be redeemed against
 *   transactions or checkouts, but can be applied when updating subscriptions.
 * @param customData - Your own structured key-value data.
 * @param timesUsed - How many times this discount has been redeemed.
 *   Automatically incremented by Paddle. Paddle counts a usage as a redemption on
 *   a checkout, transaction, or subscription. Transactions created for
 *   subscription renewals, midcycle changes, and one-time charges aren't
 *   considered a redemption.
 * @param discountGroupId - Paddle ID for the discount group related to this
 *   discount, prefixed with `dsg_`. `null` if not in a discount group.
 * @param importMeta - Import information for this entity. `null` if this entity
 *   is not imported.
 */
export declare function updateDiscount({ discountId, id, status, description, enabledForCheckout, code, type: type_, mode, amount, currencyCode, recur, maximumRecurringIntervals, usageLimit, restrictTo, expiresAt, customData, timesUsed, createdAt, updatedAt, discountGroupId, importMeta }: UpdateDiscountParams): Promise<{
    /**
     * Represents a discount entity.
     */
    data: Discount;
    /**
     * Information about this response.
     */
    meta: Meta;
}>;

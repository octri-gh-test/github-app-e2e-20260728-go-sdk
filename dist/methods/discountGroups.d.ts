import { DiscountGroup } from "../types/shared-discount";
import { Meta, PaginatedMeta } from "../types/shared";
import { DiscountGroupCreate, DiscountGroupUpdate } from "../types/discount-groups";
export interface ListDiscountGroupsParams {
    id?: string[];
    after?: string;
    perPage?: number;
    orderBy?: string;
}
/**
 * List discount groups
 *
 * Returns a paginated list of discount groups. Use the query parameters to page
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
 * @param orderBy - Order returned entities by the specified field and direction
 *   (`[ASC]` or `[DESC]`). For example, `?order_by=id[ASC]`. Valid fields for
 *   ordering: `created_at` and `id`.
 */
export declare function listDiscountGroups({ id, after, perPage, orderBy }: ListDiscountGroupsParams): Promise<{
    data: DiscountGroup[];
    /**
     * Information about this response.
     */
    meta: PaginatedMeta;
}>;
export type CreateDiscountGroupParams = DiscountGroupCreate & {};
/**
 * Create a discount group
 *
 * Creates a new discount group. If successful, your response includes a copy of
 * the new discount group entity.
 *
 * @param name - Name of this discount group, typically something short and
 *   memorable for categorization. Not shown to customers.
 */
export declare function createDiscountGroup({ name }: CreateDiscountGroupParams): Promise<{
    /**
     * Represents a discount group entity.
     */
    data: DiscountGroup;
    /**
     * Information about this response.
     */
    meta: Meta;
}>;
export interface GetDiscountGroupParams {
    discountGroupId: string;
}
/**
 * Get a discount group
 *
 * Returns a discount group using its ID.
 *
 * @param discountGroupId - Paddle ID of the discount group entity to work with.
 */
export declare function getDiscountGroup({ discountGroupId }: GetDiscountGroupParams): Promise<{
    /**
     * Represents a discount group entity.
     */
    data: DiscountGroup;
    /**
     * Information about this response.
     */
    meta: Meta;
}>;
export type UpdateDiscountGroupParams = DiscountGroupUpdate & {
    discountGroupId: string;
};
/**
 * Update a discount group
 *
 * Updates a discount group using its ID. If successful, your response includes a
 * copy of the updated discount group entity.
 *
 * @param discountGroupId - Paddle ID of the discount group entity to work with.
 * @param status - Whether this entity can be used in Paddle.
 * @param name - Name of this discount group, typically something short and
 *   memorable for categorization. Not shown to customers.
 */
export declare function updateDiscountGroup({ discountGroupId, status, name }: UpdateDiscountGroupParams): Promise<{
    /**
     * Represents a discount group entity.
     */
    data: DiscountGroup;
    /**
     * Information about this response.
     */
    meta: Meta;
}>;

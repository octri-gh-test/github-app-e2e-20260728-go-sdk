import { DiscountGroup } from "../types/shared-discount";
import { Meta, PaginatedMeta } from "../types/shared";
import { DiscountGroupCreate, DiscountGroupUpdate } from "../types/discount-groups";
import type { ClientConfig } from "../client";
import { encodePathSegment, queryValue, sdkRequest, serializeHeaders } from "../client";
import { validateLength, validatePattern, validateRange } from "../validation";

export interface ListDiscountGroupsParams {
  id?: string[];
  after?: string;
  perPage?: number;
  orderBy?: string;
  skipCount?: string;
}

/**
 * List discount groups
 *
 * Returns a paginated list of discount groups. Use the query parameters to page through results.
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
 * @param skipCount - Set to `true` to skip the count query on list operations.
 *   When set, `meta.pagination.estimated_total` returns `-1` instead of an exact
 *   count.
 */
export async function listDiscountGroups(
  config: ClientConfig,
  { id, after, perPage, orderBy, skipCount }: ListDiscountGroupsParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  data: DiscountGroup[];
  /**
   * Information about this response.
   */
  meta: PaginatedMeta;
}> {
  if (perPage != null) {
    validateRange("per_page", perPage, { max: 200 });
  }

  const _resp = await sdkRequest<{
    data: DiscountGroup[];
    /**
     * Information about this response.
     */
    meta: PaginatedMeta;
  }>({
    method: "GET",
    path: `/discount-groups`,
    operationId: "listDiscountGroups",
    responseDecoder: "json",
    query: {
      id: queryValue(id, "form", false),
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

export type CreateDiscountGroupParams = DiscountGroupCreate;

/**
 * Create a discount group
 *
 * Creates a new discount group. If successful, your response includes a copy of the new discount group entity.
 *
 * @param name - Name of this discount group, typically something short and
 *   memorable for categorization. Not shown to customers.
 */
export async function createDiscountGroup(
  config: ClientConfig,
  { name }: CreateDiscountGroupParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  /**
   * Represents a discount group entity.
   */
  data: DiscountGroup;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  validateLength("name", name, { min: 1, max: 500 });

  const _resp = await sdkRequest<{
    /**
     * Represents a discount group entity.
     */
    data: DiscountGroup;
    /**
     * Information about this response.
     */
    meta: Meta;
  }>({
    method: "POST",
    path: `/discount-groups`,
    operationId: "createDiscountGroup",
    responseDecoder: "json",
    body: {
      name,
    },
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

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
export async function getDiscountGroup(
  config: ClientConfig,
  { discountGroupId }: GetDiscountGroupParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  /**
   * Represents a discount group entity.
   */
  data: DiscountGroup;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  validatePattern("discount_group_id", discountGroupId, "^dsg_[a-z\\d]{26}$");

  const _resp = await sdkRequest<{
    /**
     * Represents a discount group entity.
     */
    data: DiscountGroup;
    /**
     * Information about this response.
     */
    meta: Meta;
  }>({
    method: "GET",
    path: `/discount-groups/${encodePathSegment(discountGroupId)}`,
    operationId: "getDiscountGroup",
    responseDecoder: "json",
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export type UpdateDiscountGroupParams = DiscountGroupUpdate & {
  discountGroupId: string;
};

/**
 * Update a discount group
 *
 * Updates a discount group using its ID. If successful, your response includes a copy of the updated discount group entity.
 *
 * @param discountGroupId - Paddle ID of the discount group entity to work with.
 * @param status - Whether this entity can be used in Paddle.
 * @param name - Name of this discount group, typically something short and
 *   memorable for categorization. Not shown to customers.
 */
export async function updateDiscountGroup(
  config: ClientConfig,
  { discountGroupId, status, name }: UpdateDiscountGroupParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  /**
   * Represents a discount group entity.
   */
  data: DiscountGroup;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  validatePattern("discount_group_id", discountGroupId, "^dsg_[a-z\\d]{26}$");

  if (name != null) {
    validateLength("name", name, { min: 1, max: 500 });
  }

  const _resp = await sdkRequest<{
    /**
     * Represents a discount group entity.
     */
    data: DiscountGroup;
    /**
     * Information about this response.
     */
    meta: Meta;
  }>({
    method: "PATCH",
    path: `/discount-groups/${encodePathSegment(discountGroupId)}`,
    operationId: "updateDiscountGroup",
    responseDecoder: "json",
    body: {
      status,
      name,
    },
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export class DiscountGroupsNamespace {
  constructor(private readonly _config: ClientConfig) {}

  /**
   * List discount groups
   *
   * Returns a paginated list of discount groups. Use the query parameters to page through results.
   */
  list(
    params: ListDiscountGroupsParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof listDiscountGroups> {
    return listDiscountGroups(this._config, params, requestOptions);
  }
  /**
   * Create a discount group
   *
   * Creates a new discount group. If successful, your response includes a copy of the new discount group entity.
   */
  create(
    params: CreateDiscountGroupParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof createDiscountGroup> {
    return createDiscountGroup(this._config, params, requestOptions);
  }
  /**
   * Get a discount group
   *
   * Returns a discount group using its ID.
   */
  get(
    params: GetDiscountGroupParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof getDiscountGroup> {
    return getDiscountGroup(this._config, params, requestOptions);
  }
  /**
   * Update a discount group
   *
   * Updates a discount group using its ID. If successful, your response includes a copy of the updated discount group entity.
   */
  update(
    params: UpdateDiscountGroupParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof updateDiscountGroup> {
    return updateDiscountGroup(this._config, params, requestOptions);
  }
}

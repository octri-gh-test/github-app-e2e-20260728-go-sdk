import {
  PriceCreate,
  PriceIncludeEnum,
  PriceIncludes,
  PriceListIncludeEnum,
  PriceUpdate,
  PriceWithProductCollectionIncludes,
} from "../types/prices";
import { StatusQuery } from "../types/shared-status";
import { DurationInterval, Meta, PaginatedMeta } from "../types/shared";
import { CatalogTypeQueryEnum } from "../types/shared-catalog";
import { Price } from "../types/shared-price";
import type { ClientConfig } from "../client";
import { encodePathSegment, queryValue, sdkRequest, serializeHeaders, toWire } from "../client";
import { validateItems, validateLength, validatePattern, validateRange } from "../validation";

export interface ListPricesParams {
  id?: string[];
  after?: string;
  perPage?: number;
  include?: PriceListIncludeEnum[];
  orderBy?: string;
  productId?: string[];
  status?: StatusQuery[];
  recurring?: boolean;
  billingCycleInterval?: DurationInterval;
  billingCycleFrequency?: number;
  type?: CatalogTypeQueryEnum;
  skipCount?: string;
}

/**
 * List prices
 *
 * Returns a paginated list of prices. Use the query parameters to page through results. By default, Paddle returns prices that are `active`. Use the `status` query parameter to return prices that are archived. Use the `include` parameter to include the related product entity in the response.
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
 * @param include - Include related entities in the response.
 * @param orderBy - Order returned entities by the specified field and direction
 *   (`[ASC]` or `[DESC]`). For example, `?order_by=id[ASC]`. Valid fields for
 *   ordering: `billing_cycle.frequency`, `billing_cycle.interval`, `id`,
 *   `product_id`, `quantity.maximum`, `quantity.minimum`, `status`, `tax_mode`,
 *   `unit_price.amount`, and `unit_price.currency_code`.
 * @param productId - Return entities related to the specified product. Use a
 *   comma-separated list to specify multiple product IDs.
 * @param status - Return entities that match the specified status. Use a
 *   comma-separated list to specify multiple status values.
 * @param recurring - Determine whether returned entities are for recurring
 *   prices (`true`) or one-time prices (`false`).
 * @param billingCycleInterval - Return entities where the price billing cycle
 *   interval matches this value.
 * @param billingCycleFrequency - Return entities where the price billing cycle
 *   frequency matches this value.
 * @param type_ - Return items that match the specified type.
 * @param skipCount - Set to `true` to skip the count query on list operations.
 *   When set, `meta.pagination.estimated_total` returns `-1` instead of an exact
 *   count.
 */
export async function listPrices(
  config: ClientConfig,
  {
    id,
    after,
    perPage,
    include,
    orderBy,
    productId,
    status,
    recurring,
    billingCycleInterval,
    billingCycleFrequency,
    type: type_,
    skipCount,
  }: ListPricesParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  data: PriceIncludes[];
  /**
   * Information about this response.
   */
  meta: PaginatedMeta;
}> {
  if (perPage != null) {
    validateRange("per_page", perPage, { max: 200 });
  }

  if (billingCycleFrequency != null) {
    validateRange("billing_cycle.frequency", billingCycleFrequency, { min: 1 });
  }

  const _resp = await sdkRequest<{
    data: PriceIncludes[];
    /**
     * Information about this response.
     */
    meta: PaginatedMeta;
  }>({
    method: "GET",
    path: `/prices`,
    operationId: "listPrices",
    responseDecoder: "json",
    query: {
      id: queryValue(id, "form", false),
      after: queryValue(after, "form", false),
      per_page: queryValue(perPage, "form", false),
      include: queryValue(include, "form", false),
      order_by: queryValue(orderBy, "form", false),
      product_id: queryValue(productId, "form", false),
      status: queryValue(status, "form", false),
      recurring: queryValue(recurring, "form", false),
      "billing_cycle.interval": queryValue(billingCycleInterval, "form", false),
      "billing_cycle.frequency": queryValue(billingCycleFrequency, "form", false),
      type: queryValue(type_, "form", false),
    },
    headers: serializeHeaders({ "Skip-Count": skipCount }),
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export type CreatePriceParams = PriceCreate;

/**
 * Create a price
 *
 * Creates a new price. Prices describe how you charge for products. You must include a `product_id` in your request to relate this price to a product. If you omit the `quantity` object, Paddle automatically sets a minimum of `1` and a maximum of `100` for you. This means the most units that a customer can buy is 100. Set a quantity if you'd like to offer a different amount. If successful, your response includes a copy of the new price entity.
 *
 * @param description - Internal description for this price, not shown to
 *   customers. Typically notes for your team.
 * @param productId - Paddle ID for the product that this price is for, prefixed
 *   with `pro_`.
 * @param unitPrice - Base price. This price applies to all customers, except for
 *   customers located in countries where you have `unit_price_overrides`.
 * @param id - Optional API value serialized in the `id` wire field.
 * @param type_ - Type of item. Standard items are considered part of your
 *   catalog and are shown in the Paddle dashboard. If omitted, defaults to
 *   `standard`.
 * @param name - Optional API value serialized in the `name` wire field.
 * @param billingCycle - How often this price should be charged. `null` if price
 *   is non-recurring (one-time). If omitted, defaults to `null`.
 * @param trialPeriod - Trial period for the product related to this price. The
 *   billing cycle begins once the trial period is over. `null` for no trial
 *   period. Requires `billing_cycle`. If omitted, defaults to `null`.
 * @param taxMode - How tax is calculated for this price. If omitted, defaults to
 *   `account_setting`.
 * @param unitPriceOverrides - List of unit price overrides. Use to override the
 *   base price with a custom price and currency for a country or group of
 *   countries.
 * @param quantity - Limits on how many times the related product can be
 *   purchased at this price. Useful for discount campaigns. If omitted, defaults
 *   to 1-100.
 * @param customData - Your own structured key-value data.
 * @param importMeta - Import information for this entity. `null` if this entity
 *   is not imported.
 */
export async function createPrice(
  config: ClientConfig,
  {
    description,
    productId,
    unitPrice,
    id,
    type: type_,
    name,
    billingCycle,
    trialPeriod,
    taxMode,
    unitPriceOverrides,
    quantity,
    customData,
    importMeta,
  }: CreatePriceParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  /**
   * Represents a price entity.
   */
  data: Price;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  validateLength("description", description, { min: 2, max: 500 });
  validatePattern("description", description, ".*\\S.*");

  if (unitPriceOverrides != null) {
    validateItems("unit_price_overrides", unitPriceOverrides, { max: 250 });
  }

  const _resp = await sdkRequest<{
    /**
     * Represents a price entity.
     */
    data: Price;
    /**
     * Information about this response.
     */
    meta: Meta;
  }>({
    method: "POST",
    path: `/prices`,
    operationId: "createPrice",
    responseDecoder: "json",
    body: {
      description,
      product_id: productId,
      unit_price: toWire(unitPrice, "Money"),
      id,
      ["type"]: type_,
      name,
      billing_cycle: billingCycle,
      trial_period: toWire(trialPeriod, "PriceTrialDurationCreate"),
      tax_mode: taxMode,
      unit_price_overrides: toWire(unitPriceOverrides, "UnitPriceOverride"),
      quantity,
      custom_data: customData,
      import_meta: toWire(importMeta, "ImportMeta"),
    },
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export interface GetPriceParams {
  priceId: string;
  include?: PriceIncludeEnum[];
}

/**
 * Get a price
 *
 * Returns a price using its ID. Use the `include` parameter to include the related product entity in the response.
 *
 * @param priceId - Paddle ID of the price entity to work with.
 * @param include - Include related entities in the response.
 */
export async function getPrice(
  config: ClientConfig,
  { priceId, include }: GetPriceParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  /**
   * Represents a price entity with included entities, including product collections.
   */
  data: PriceWithProductCollectionIncludes;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  const _resp = await sdkRequest<{
    /**
     * Represents a price entity with included entities, including product collections.
     */
    data: PriceWithProductCollectionIncludes;
    /**
     * Information about this response.
     */
    meta: Meta;
  }>({
    method: "GET",
    path: `/prices/${encodePathSegment(priceId)}`,
    operationId: "getPrice",
    responseDecoder: "json",
    query: {
      include: queryValue(include, "form", false),
    },
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export type UpdatePriceParams = PriceUpdate & {
  priceId: string;
};

/**
 * Update a price
 *
 * Updates a price using its ID. If successful, your response includes a copy of the updated price entity.
 *
 * @param priceId - Paddle ID of the price entity to work with.
 * @param description - Internal description for this price, not shown to
 *   customers. Typically notes for your team.
 * @param type_ - Optional API value serialized in the `type` wire field.
 * @param name - Optional API value serialized in the `name` wire field.
 * @param billingCycle - How often this price should be charged. `null` if price
 *   is non-recurring (one-time).
 * @param trialPeriod - Trial period for the product related to this price. The
 *   billing cycle begins once the trial period is over. `null` for no trial
 *   period. Requires `billing_cycle`.
 * @param taxMode - Optional API value serialized in the `tax_mode` wire field.
 * @param unitPrice - Base price. This price applies to all customers, except for
 *   customers located in countries where you have `unit_price_overrides`.
 * @param unitPriceOverrides - List of unit price overrides. Use to override the
 *   base price with a custom price and currency for a country or group of
 *   countries.
 * @param quantity - Limits on how many times the related product can be
 *   purchased at this price. Useful for discount campaigns.
 * @param status - Whether this entity can be used in Paddle.
 * @param customData - Your own structured key-value data.
 */
export async function updatePrice(
  config: ClientConfig,
  {
    priceId,
    description,
    type: type_,
    name,
    billingCycle,
    trialPeriod,
    taxMode,
    unitPrice,
    unitPriceOverrides,
    quantity,
    status,
    customData,
  }: UpdatePriceParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  /**
   * Represents a price entity.
   */
  data: Price;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  if (description != null) {
    validateLength("description", description, { min: 2, max: 500 });
    validatePattern("description", description, ".*\\S.*");
  }

  if (unitPriceOverrides != null) {
    validateItems("unit_price_overrides", unitPriceOverrides, { max: 250 });
  }

  const _resp = await sdkRequest<{
    /**
     * Represents a price entity.
     */
    data: Price;
    /**
     * Information about this response.
     */
    meta: Meta;
  }>({
    method: "PATCH",
    path: `/prices/${encodePathSegment(priceId)}`,
    operationId: "updatePrice",
    responseDecoder: "json",
    body: {
      description,
      ["type"]: type_,
      name,
      billing_cycle: billingCycle,
      trial_period: toWire(trialPeriod, "PriceTrialDurationUpdate"),
      tax_mode: taxMode,
      unit_price: toWire(unitPrice, "Money"),
      unit_price_overrides: toWire(unitPriceOverrides, "UnitPriceOverride"),
      quantity,
      status,
      custom_data: customData,
    },
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export class PricesNamespace {
  constructor(private readonly _config: ClientConfig) {}

  /**
   * List prices
   *
   * Returns a paginated list of prices. Use the query parameters to page through results. By default, Paddle returns prices that are `active`. Use the `status` query parameter to return prices that are archived. Use the `include` parameter to include the related product entity in the response.
   */
  list(
    params: ListPricesParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof listPrices> {
    return listPrices(this._config, params, requestOptions);
  }
  /**
   * Create a price
   *
   * Creates a new price. Prices describe how you charge for products. You must include a `product_id` in your request to relate this price to a product. If you omit the `quantity` object, Paddle automatically sets a minimum of `1` and a maximum of `100` for you. This means the most units that a customer can buy is 100. Set a quantity if you'd like to offer a different amount. If successful, your response includes a copy of the new price entity.
   */
  create(
    params: CreatePriceParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof createPrice> {
    return createPrice(this._config, params, requestOptions);
  }
  /**
   * Get a price
   *
   * Returns a price using its ID. Use the `include` parameter to include the related product entity in the response.
   */
  get(
    params: GetPriceParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof getPrice> {
    return getPrice(this._config, params, requestOptions);
  }
  /**
   * Update a price
   *
   * Updates a price using its ID. If successful, your response includes a copy of the updated price entity.
   */
  update(
    params: UpdatePriceParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof updatePrice> {
    return updatePrice(this._config, params, requestOptions);
  }
}

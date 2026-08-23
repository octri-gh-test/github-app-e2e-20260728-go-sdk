import { StatusQuery } from "../../types/shared-status";
import { Business } from "../../types/shared-business";
import { Meta, PaginatedMeta } from "../../types/shared";
import { CustomerId } from "../../types/shared-customer";
import { BusinessCreate, BusinessUpdate } from "../../types/customers";
import type { ClientConfig } from "../../client";
import { encodePathSegment, queryValue, sdkRequest, serializeHeaders, toWire } from "../../client";
import { validateItems, validateLength, validatePattern, validateRange } from "../../validation";

export interface ListBusinessesParams {
  customerId: CustomerId;
  id?: string[];
  after?: string;
  perPage?: number;
  orderBy?: string;
  status?: StatusQuery[];
  search?: string;
  skipCount?: string;
}

/**
 * List businesses for a customer
 *
 * Returns a paginated list of businesses for a customer. Use the query parameters to page through results. By default, Paddle returns businesses that are `active`. Use the `status` query parameter to return businesses that are archived.
 *
 * @param customerId - Paddle ID of the customer entity to work with.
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
 *   ordering: `id`.
 * @param status - Return entities that match the specified status. Use a
 *   comma-separated list to specify multiple status values.
 * @param search - Return entities that match a search query. Searches all
 *   fields, including contacts, except `status`, `created_at`, and `updated_at`.
 * @param skipCount - Set to `true` to skip the count query on list operations.
 *   When set, `meta.pagination.estimated_total` returns `-1` instead of an exact
 *   count.
 */
export async function listBusinesses(
  config: ClientConfig,
  { customerId, id, after, perPage, orderBy, status, search, skipCount }: ListBusinessesParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  data: Business[];
  /**
   * Information about this response.
   */
  meta: PaginatedMeta;
}> {
  validatePattern("customer_id", customerId, "^ctm_[a-z\\d]{26}$");

  if (perPage != null) {
    validateRange("per_page", perPage, { max: 200 });
  }

  if (search != null) {
    validateLength("search", search, { max: 100 });
  }

  const _resp = await sdkRequest<{
    data: Business[];
    /**
     * Information about this response.
     */
    meta: PaginatedMeta;
  }>({
    method: "GET",
    path: `/customers/${encodePathSegment(customerId)}/businesses`,
    operationId: "listBusinesses",
    responseDecoder: "json",
    query: {
      id: queryValue(id, "form", false),
      after: queryValue(after, "form", false),
      per_page: queryValue(perPage, "form", false),
      order_by: queryValue(orderBy, "form", false),
      status: queryValue(status, "form", false),
      search: queryValue(search, "form", false),
    },
    headers: serializeHeaders({ "Skip-Count": skipCount }),
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export type CreateBusinessParams = BusinessCreate & {
  customerId: CustomerId;
};

/**
 * Create a business for a customer
 *
 * Creates a new business for a customer. If successful, your response includes a copy of the new business entity.
 *
 * @param customerId - Paddle ID of the customer entity to work with.
 * @param name - Name of this business.
 * @param id - Optional API value serialized in the `id` wire field.
 * @param companyNumber - Company number for this business.
 * @param taxIdentifier - Tax or VAT Number for this business.
 * @param contacts - List of contacts related to this business, typically used
 *   for sending invoices.
 * @param customData - Your own structured key-value data.
 * @param importMeta - Import information for this entity. `null` if this entity
 *   is not imported.
 */
export async function createBusiness(
  config: ClientConfig,
  {
    customerId,
    name,
    id,
    companyNumber,
    taxIdentifier,
    contacts,
    customData,
    importMeta,
  }: CreateBusinessParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  /**
   * Represents a business entity.
   */
  data: Business;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  validatePattern("customer_id", customerId, "^ctm_[a-z\\d]{26}$");

  validateLength("name", name, { min: 1 });

  if (companyNumber != null) {
    validateLength("company_number", companyNumber, { max: 1024 });
  }

  if (taxIdentifier != null) {
    validateLength("tax_identifier", taxIdentifier, { max: 1024 });
  }

  if (contacts != null) {
    validateItems("contacts", contacts, { max: 100 });
  }

  const _resp = await sdkRequest<{
    /**
     * Represents a business entity.
     */
    data: Business;
    /**
     * Information about this response.
     */
    meta: Meta;
  }>({
    method: "POST",
    path: `/customers/${encodePathSegment(customerId)}/businesses`,
    operationId: "createBusiness",
    responseDecoder: "json",
    body: {
      name,
      id,
      company_number: companyNumber,
      tax_identifier: taxIdentifier,
      contacts,
      custom_data: customData,
      import_meta: toWire(importMeta, "ImportMeta"),
    },
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export interface GetBusinessParams {
  businessId: string;
  customerId: CustomerId;
}

/**
 * Get a business for a customer
 *
 * Returns a business for a customer using its ID and related customer ID.
 *
 * @param businessId - Paddle ID of the business entity to work with.
 * @param customerId - Paddle ID of the customer entity to work with.
 */
export async function getBusiness(
  config: ClientConfig,
  { businessId, customerId }: GetBusinessParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  /**
   * Represents a business entity.
   */
  data: Business;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  validatePattern("customer_id", customerId, "^ctm_[a-z\\d]{26}$");

  const _resp = await sdkRequest<{
    /**
     * Represents a business entity.
     */
    data: Business;
    /**
     * Information about this response.
     */
    meta: Meta;
  }>({
    method: "GET",
    path: `/customers/${encodePathSegment(customerId)}/businesses/${encodePathSegment(businessId)}`,
    operationId: "getBusiness",
    responseDecoder: "json",
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export type UpdateBusinessParams = BusinessUpdate & {
  businessId: string;
  customerId: CustomerId;
};

/**
 * Update a business for a customer
 *
 * Updates a business for a customer using its ID and related customer ID. If successful, your response includes a copy of the updated business entity.
 *
 * @param businessId - Paddle ID of the business entity to work with.
 * @param customerId - Paddle ID of the customer entity to work with.
 * @param name - Name of this business.
 * @param companyNumber - Company number for this business.
 * @param taxIdentifier - Tax or VAT Number for this business.
 * @param status - Whether this entity can be used in Paddle.
 * @param contacts - List of contacts related to this business, typically used
 *   for sending invoices.
 * @param customData - Your own structured key-value data.
 */
export async function updateBusiness(
  config: ClientConfig,
  {
    businessId,
    customerId,
    name,
    companyNumber,
    taxIdentifier,
    status,
    contacts,
    customData,
  }: UpdateBusinessParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  /**
   * Represents a business entity.
   */
  data: Business;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  validatePattern("customer_id", customerId, "^ctm_[a-z\\d]{26}$");

  if (name != null) {
    validateLength("name", name, { min: 1 });
  }

  if (companyNumber != null) {
    validateLength("company_number", companyNumber, { max: 1024 });
  }

  if (taxIdentifier != null) {
    validateLength("tax_identifier", taxIdentifier, { max: 1024 });
  }

  if (contacts != null) {
    validateItems("contacts", contacts, { max: 100 });
  }

  const _resp = await sdkRequest<{
    /**
     * Represents a business entity.
     */
    data: Business;
    /**
     * Information about this response.
     */
    meta: Meta;
  }>({
    method: "PATCH",
    path: `/customers/${encodePathSegment(customerId)}/businesses/${encodePathSegment(businessId)}`,
    operationId: "updateBusiness",
    responseDecoder: "json",
    body: {
      name,
      company_number: companyNumber,
      tax_identifier: taxIdentifier,
      status,
      contacts,
      custom_data: customData,
    },
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export class CustomersBusinessesNamespace {
  constructor(private readonly _config: ClientConfig) {}

  /**
   * List businesses for a customer
   *
   * Returns a paginated list of businesses for a customer. Use the query parameters to page through results. By default, Paddle returns businesses that are `active`. Use the `status` query parameter to return businesses that are archived.
   */
  list(
    params: ListBusinessesParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof listBusinesses> {
    return listBusinesses(this._config, params, requestOptions);
  }
  /**
   * Create a business for a customer
   *
   * Creates a new business for a customer. If successful, your response includes a copy of the new business entity.
   */
  create(
    params: CreateBusinessParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof createBusiness> {
    return createBusiness(this._config, params, requestOptions);
  }
  /**
   * Get a business for a customer
   *
   * Returns a business for a customer using its ID and related customer ID.
   */
  get(
    params: GetBusinessParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof getBusiness> {
    return getBusiness(this._config, params, requestOptions);
  }
  /**
   * Update a business for a customer
   *
   * Updates a business for a customer using its ID and related customer ID. If successful, your response includes a copy of the updated business entity.
   */
  update(
    params: UpdateBusinessParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof updateBusiness> {
    return updateBusiness(this._config, params, requestOptions);
  }
}

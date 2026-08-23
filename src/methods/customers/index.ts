import { StatusQuery } from "../../types/shared-status";
import { Customer, CustomerId } from "../../types/shared-customer";
import { Meta, PaginatedMeta } from "../../types/shared";
import { CustomerCreate, CustomerIncludes, CustomerUpdate } from "../../types/customers";
import type { ClientConfig } from "../../client";
import { encodePathSegment, queryValue, sdkRequest, serializeHeaders, toWire } from "../../client";
import { validateItems, validateLength, validatePattern, validateRange } from "../../validation";

export interface ListCustomersParams {
  id?: string[];
  after?: string;
  perPage?: number;
  email?: string[];
  orderBy?: string;
  status?: StatusQuery[];
  search?: string;
  skipCount?: string;
}

/**
 * List customers
 *
 * Returns a paginated list of customers. Use the query parameters to page through results. By default, Paddle returns customers that are `active`. Use the `status` query parameter to return customers that are archived.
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
 * @param email - Return entities that exactly match the specified email address.
 *   Use a comma-separated list to specify multiple email addresses. Recommended
 *   for precise matching of email addresses.
 * @param orderBy - Order returned entities by the specified field and direction
 *   (`[ASC]` or `[DESC]`). For example, `?order_by=id[ASC]`. Valid fields for
 *   ordering: `id`.
 * @param status - Return entities that match the specified status. Use a
 *   comma-separated list to specify multiple status values.
 * @param search - Return entities that match a search query. Searches `id`,
 *   `name`, and `email` fields. Use the `email` query parameter for precise
 *   matching of email addresses.
 * @param skipCount - Set to `true` to skip the count query on list operations.
 *   When set, `meta.pagination.estimated_total` returns `-1` instead of an exact
 *   count.
 */
export async function listCustomers(
  config: ClientConfig,
  { id, after, perPage, email, orderBy, status, search, skipCount }: ListCustomersParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  data: Customer[];
  /**
   * Information about this response.
   */
  meta: PaginatedMeta;
}> {
  if (perPage != null) {
    validateRange("per_page", perPage, { max: 200 });
  }

  if (email != null) {
    validateItems("email", email, { max: 100 });
  }

  if (search != null) {
    validateLength("search", search, { max: 100 });
  }

  const _resp = await sdkRequest<{
    data: Customer[];
    /**
     * Information about this response.
     */
    meta: PaginatedMeta;
  }>({
    method: "GET",
    path: `/customers`,
    operationId: "listCustomers",
    responseDecoder: "json",
    query: {
      id: queryValue(id, "form", false),
      after: queryValue(after, "form", false),
      per_page: queryValue(perPage, "form", false),
      email: queryValue(email, "form", false),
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

export type CreateCustomerParams = CustomerCreate;

/**
 * Create a customer
 *
 * Creates a new customer. If successful, your response includes a copy of the new customer entity.
 *
 * @param email - Email address for this customer.
 * @param id - Optional API value serialized in the `id` wire field.
 * @param name - Full name of this customer. Required when creating transactions
 *   where `collection_mode` is `manual` (invoices).
 * @param marketingConsent - Whether this customer opted into marketing from you.
 *   `false` unless customers check the marketing consent box when using Paddle
 *   Checkout. Set automatically by Paddle.
 * @param customData - Your own structured key-value data.
 * @param locale - Valid IETF BCP 47 short form locale tag. If omitted, defaults
 *   to `en`.
 * @param importMeta - Import information for this entity. `null` if this entity
 *   is not imported.
 */
export async function createCustomer(
  config: ClientConfig,
  { email, id, name, marketingConsent, customData, locale, importMeta }: CreateCustomerParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  /**
   * Represents a customer entity.
   */
  data: Customer;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  const _resp = await sdkRequest<{
    /**
     * Represents a customer entity.
     */
    data: Customer;
    /**
     * Information about this response.
     */
    meta: Meta;
  }>({
    method: "POST",
    path: `/customers`,
    operationId: "createCustomer",
    responseDecoder: "json",
    body: {
      email,
      id,
      name,
      marketing_consent: marketingConsent,
      custom_data: customData,
      locale,
      import_meta: toWire(importMeta, "ImportMeta"),
    },
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export interface GetCustomerParams {
  customerId: CustomerId;
}

/**
 * Get a customer
 *
 * Returns a customer using its ID.
 *
 * @param customerId - Paddle ID of the customer entity to work with.
 */
export async function getCustomer(
  config: ClientConfig,
  { customerId }: GetCustomerParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  /**
   * Represents a customer entity with included entities.
   */
  data: CustomerIncludes;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  validatePattern("customer_id", customerId, "^ctm_[a-z\\d]{26}$");

  const _resp = await sdkRequest<{
    /**
     * Represents a customer entity with included entities.
     */
    data: CustomerIncludes;
    /**
     * Information about this response.
     */
    meta: Meta;
  }>({
    method: "GET",
    path: `/customers/${encodePathSegment(customerId)}`,
    operationId: "getCustomer",
    responseDecoder: "json",
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export type UpdateCustomerParams = CustomerUpdate & {
  customerId: CustomerId;
};

/**
 * Update a customer
 *
 * Updates a customer using its ID. If successful, your response includes a copy of the updated customer entity.
 *
 * @param customerId - Paddle ID of the customer entity to work with.
 * @param name - Full name of this customer. Required when creating transactions
 *   where `collection_mode` is `manual` (invoices).
 * @param email - Email address for this customer.
 * @param marketingConsent - Whether this customer opted into marketing from you.
 *   `false` unless customers check the marketing consent box when using Paddle
 *   Checkout. Set automatically by Paddle.
 * @param status - Whether this entity can be used in Paddle.
 * @param customData - Your own structured key-value data.
 * @param locale - Valid IETF BCP 47 short form locale tag.
 * @param importMeta - Import information for this entity. `null` if this entity
 *   is not imported.
 */
export async function updateCustomer(
  config: ClientConfig,
  {
    customerId,
    name,
    email,
    marketingConsent,
    status,
    customData,
    locale,
    importMeta,
  }: UpdateCustomerParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  /**
   * Represents a customer entity.
   */
  data: Customer;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  validatePattern("customer_id", customerId, "^ctm_[a-z\\d]{26}$");

  const _resp = await sdkRequest<{
    /**
     * Represents a customer entity.
     */
    data: Customer;
    /**
     * Information about this response.
     */
    meta: Meta;
  }>({
    method: "PATCH",
    path: `/customers/${encodePathSegment(customerId)}`,
    operationId: "updateCustomer",
    responseDecoder: "json",
    body: {
      name,
      email,
      marketing_consent: marketingConsent,
      status,
      custom_data: customData,
      locale,
      import_meta: toWire(importMeta, "ImportMeta"),
    },
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export * from "./addresses";
export * from "./businesses";
export * from "./creditBalances";
export * from "./authToken";
export * from "./portalSessions";
export * from "./paymentMethods";
import { CustomersAddressesNamespace } from "./addresses";
import { CustomersBusinessesNamespace } from "./businesses";
import { CustomersCreditBalancesNamespace } from "./creditBalances";
import { CustomersAuthTokenNamespace } from "./authToken";
import { CustomersPortalSessionsNamespace } from "./portalSessions";
import { CustomersPaymentMethodsNamespace } from "./paymentMethods";

export class CustomersNamespace {
  readonly addresses: CustomersAddressesNamespace;
  readonly businesses: CustomersBusinessesNamespace;
  readonly creditBalances: CustomersCreditBalancesNamespace;
  readonly authToken: CustomersAuthTokenNamespace;
  readonly portalSessions: CustomersPortalSessionsNamespace;
  readonly paymentMethods: CustomersPaymentMethodsNamespace;

  constructor(private readonly _config: ClientConfig) {
    this.addresses = new CustomersAddressesNamespace(this._config);
    this.businesses = new CustomersBusinessesNamespace(this._config);
    this.creditBalances = new CustomersCreditBalancesNamespace(this._config);
    this.authToken = new CustomersAuthTokenNamespace(this._config);
    this.portalSessions = new CustomersPortalSessionsNamespace(this._config);
    this.paymentMethods = new CustomersPaymentMethodsNamespace(this._config);
  }

  /**
   * List customers
   *
   * Returns a paginated list of customers. Use the query parameters to page through results. By default, Paddle returns customers that are `active`. Use the `status` query parameter to return customers that are archived.
   */
  list(
    params: ListCustomersParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof listCustomers> {
    return listCustomers(this._config, params, requestOptions);
  }
  /**
   * Create a customer
   *
   * Creates a new customer. If successful, your response includes a copy of the new customer entity.
   */
  create(
    params: CreateCustomerParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof createCustomer> {
    return createCustomer(this._config, params, requestOptions);
  }
  /**
   * Get a customer
   *
   * Returns a customer using its ID.
   */
  get(
    params: GetCustomerParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof getCustomer> {
    return getCustomer(this._config, params, requestOptions);
  }
  /**
   * Update a customer
   *
   * Updates a customer using its ID. If successful, your response includes a copy of the updated customer entity.
   */
  update(
    params: UpdateCustomerParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof updateCustomer> {
    return updateCustomer(this._config, params, requestOptions);
  }
}

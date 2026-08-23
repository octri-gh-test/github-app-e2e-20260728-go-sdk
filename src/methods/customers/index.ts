import { StatusQuery } from "../../types/shared-status";
import { Customer, CustomerId } from "../../types/shared-customer";
import { Meta, PaginatedMeta } from "../../types/shared";
import { CustomerCreate, CustomerIncludes, CustomerUpdate } from "../../types/customers";
import { sdkRequest } from "../../client";
import { validateEnum, validateItems, validateLength, validatePattern, validateRange } from "../../validation";

export interface ListCustomersParams {
  id?: string[];
  after?: string;
  perPage?: number;
  email?: string[];
  orderBy?: string;
  status?: StatusQuery[];
  search?: string;
}

/**
 * List customers
 *
 * Returns a paginated list of customers. Use the query parameters to page through
 * results. By default, Paddle returns customers that are `active`. Use the
 * `status` query parameter to return customers that are archived.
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
 */
export async function listCustomers({ id, after, perPage, email, orderBy, status, search }: ListCustomersParams): Promise<{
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
    query: {
      "id": id,
      "after": after,
      "per_page": perPage,
      "email": email,
      "order_by": orderBy,
      "status": status,
      "search": search,
    },
  });
  return _resp.data;
}

export type CreateCustomerParams = CustomerCreate & {};

/**
 * Create a customer
 *
 * Creates a new customer. If successful, your response includes a copy of the new
 * customer entity.
 *
 * @param email - Email address for this customer.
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
export async function createCustomer({ email, id, name, marketingConsent, customData, locale, importMeta }: CreateCustomerParams): Promise<{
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
    body: {
      email,
      id,
      name,
      marketing_consent: marketingConsent,
      custom_data: customData,
      locale,
      import_meta: importMeta,
    },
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
export async function getCustomer({ customerId }: GetCustomerParams): Promise<{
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
    path: `/customers/${encodeURIComponent(String(customerId))}`,
    operationId: "getCustomer",
  });
  return _resp.data;
}

export type UpdateCustomerParams = CustomerUpdate & {
  customerId: CustomerId;
};

/**
 * Update a customer
 *
 * Updates a customer using its ID. If successful, your response includes a copy of
 * the updated customer entity.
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
export async function updateCustomer({ customerId, name, email, marketingConsent, status, customData, locale, importMeta }: UpdateCustomerParams): Promise<{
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

  if (status != null) {
    validateEnum("status", status, ["active", "archived"] as const);
  }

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
    path: `/customers/${encodeURIComponent(String(customerId))}`,
    operationId: "updateCustomer",
    body: {
      name,
      email,
      marketing_consent: marketingConsent,
      status,
      custom_data: customData,
      locale,
      import_meta: importMeta,
    },
  });
  return _resp.data;
}

export * from "./addresses";
export * from "./businesses";
export * from "./creditBalances";
export * from "./authToken";
export * from "./portalSessions";
export * from "./paymentMethods";
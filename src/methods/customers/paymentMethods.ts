import { CustomerPaymentMethod } from "../../types/customers";
import { Meta, PaginatedMeta } from "../../types/shared";
import { CustomerId } from "../../types/shared-customer";
import { sdkRequest } from "../../client";
import { validatePattern, validateRange } from "../../validation";

export interface ListCustomerPaymentMethodsParams {
  customerId: CustomerId;
  after?: string;
  perPage?: number;
  addressId?: string[];
  orderBy?: string;
  supportsCheckout?: boolean;
}

/**
 * List payment methods for a customer
 *
 * Returns a paginated list of payment methods that a customer has saved. Use the
 * query parameters to page through results. Customers can choose to save payment
 * methods when purchasing one-time items and subscriptions by checking a box when
 * completing checkout. You can present customers with their saved payment methods
 * when they make a purchase in the future. Returns an empty list where customers
 * have not saved any payment methods, or have deleted all previously saved payment
 * methods.
 *
 * @param customerId - Paddle ID of the customer entity to work with.
 * @param after - Return entities after the specified Paddle ID when working with
 *   paginated endpoints. Used in the `meta.pagination.next` URL in responses for
 *   list operations.
 * @param perPage - Set how many entities are returned per page. Paddle returns
 *   the maximum number of results if a number greater than the maximum is
 *   requested. Check `meta.pagination.per_page` in the response to see how many
 *   were returned. Default: `50`; Maximum: `200`.
 * @param addressId - Return entities related to the specified address. Use a
 *   comma-separated list to specify multiple address IDs.
 * @param orderBy - Order returned entities by the specified field and direction
 *   (`[ASC]` or `[DESC]`). For example, `?order_by=id[ASC]`. Valid fields for
 *   ordering: `id`.
 * @param supportsCheckout - Return entities that support being presented at
 *   checkout (`true`) or not (`false`).
 */
export async function listCustomerPaymentMethods({ customerId, after, perPage, addressId, orderBy, supportsCheckout }: ListCustomerPaymentMethodsParams): Promise<{
  data: CustomerPaymentMethod[];
  /**
   * Information about this response.
   */
  meta: PaginatedMeta;
}> {
  validatePattern("customer_id", customerId, "^ctm_[a-z\\d]{26}$");

  if (perPage != null) {
    validateRange("per_page", perPage, { max: 200 });
  }

  const _resp = await sdkRequest<{
  data: CustomerPaymentMethod[];
  /**
   * Information about this response.
   */
  meta: PaginatedMeta;
}>({
    method: "GET",
    path: `/customers/${encodeURIComponent(String(customerId))}/payment-methods`,
    operationId: "listCustomerPaymentMethods",
    query: {
      "after": after,
      "per_page": perPage,
      "address_id": addressId,
      "order_by": orderBy,
      "supports_checkout": supportsCheckout,
    },
  });
  return _resp.data;
}

export interface GetCustomerPaymentMethodParams {
  customerId: CustomerId;
  paymentMethodId: string;
}

/**
 * Get a payment method for a customer
 *
 * Returns a payment method for a customer using its ID and related customer ID.
 *
 * @param customerId - Paddle ID of the customer entity to work with.
 * @param paymentMethodId - Paddle ID of the payment method entity to work with.
 */
export async function getCustomerPaymentMethod({ customerId, paymentMethodId }: GetCustomerPaymentMethodParams): Promise<{
  /**
   * Represents a customer payment method entity.
   */
  data: CustomerPaymentMethod;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  validatePattern("customer_id", customerId, "^ctm_[a-z\\d]{26}$");

  const _resp = await sdkRequest<{
  /**
   * Represents a customer payment method entity.
   */
  data: CustomerPaymentMethod;
  /**
   * Information about this response.
   */
  meta: Meta;
}>({
    method: "GET",
    path: `/customers/${encodeURIComponent(String(customerId))}/payment-methods/${encodeURIComponent(String(paymentMethodId))}`,
    operationId: "getCustomerPaymentMethod",
  });
  return _resp.data;
}

export interface DeleteCustomerPaymentMethodParams {
  customerId: CustomerId;
  paymentMethodId: string;
}

/**
 * Delete a payment method for a customer
 *
 * Deletes a customer payment method using its ID. Deleted payment methods are no
 * longer saved and presented to the customer for future purchases. Saved payment
 * methods can't be deleted if tied to an `active`, `trialing`, `paused`, or
 * `past_due` subscription. Update the subscription's payment method first, then
 * delete the saved payment method. There's no way to recover a deleted saved
 * payment method. It's permanently removed from that customer.
 *
 * @param customerId - Paddle ID of the customer entity to work with.
 * @param paymentMethodId - Paddle ID of the payment method entity to work with.
 */
export async function deleteCustomerPaymentMethod({ customerId, paymentMethodId }: DeleteCustomerPaymentMethodParams): Promise<any> {
  validatePattern("customer_id", customerId, "^ctm_[a-z\\d]{26}$");

  const _resp = await sdkRequest({
    method: "DELETE",
    path: `/customers/${encodeURIComponent(String(customerId))}/payment-methods/${encodeURIComponent(String(paymentMethodId))}`,
    operationId: "deleteCustomerPaymentMethod",
  });
  return _resp.data;
}

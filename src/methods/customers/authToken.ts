import { CustomerAuthenticationToken } from "../../types/customers";
import { Meta } from "../../types/shared";
import { CustomerId } from "../../types/shared-customer";
import { sdkRequest } from "../../client";
import { validatePattern } from "../../validation";

export interface GenerateCustomerAuthenticationTokenParams {
  customerId: CustomerId;
}

/**
 * Generate an authentication token for a customer
 *
 * Generates an authentication token for a customer. You can pass a generated
 * authentication token to Paddle.js when opening a checkout to let customers work
 * with saved payment methods. Authentication tokens are temporary and shouldn't be
 * cached. They're valid until the `expires_at` date returned in the response.
 *
 * @param customerId - Paddle ID of the customer entity to work with.
 */
export async function generateCustomerAuthenticationToken({ customerId }: GenerateCustomerAuthenticationTokenParams): Promise<{
  /**
   * Represents a customer authentication token.
   */
  data: CustomerAuthenticationToken;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  validatePattern("customer_id", customerId, "^ctm_[a-z\\d]{26}$");

  const _resp = await sdkRequest<{
  /**
   * Represents a customer authentication token.
   */
  data: CustomerAuthenticationToken;
  /**
   * Information about this response.
   */
  meta: Meta;
}>({
    method: "POST",
    path: `/customers/${encodeURIComponent(String(customerId))}/auth-token`,
    operationId: "generateCustomerAuthenticationToken",
  });
  return _resp.data;
}

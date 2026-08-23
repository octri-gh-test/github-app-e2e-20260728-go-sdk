import { CustomerAuthenticationToken } from "../../types/customers";
import { Meta } from "../../types/shared";
import { CustomerId } from "../../types/shared-customer";
import type { ClientConfig } from "../../client";
import { encodePathSegment, sdkRequest } from "../../client";
import { validatePattern } from "../../validation";

export interface GenerateCustomerAuthenticationTokenParams {
  customerId: CustomerId;
}

/**
 * Generate an authentication token for a customer
 *
 * Generates an authentication token for a customer. You can pass a generated authentication token to Paddle.js when opening a checkout to let customers work with saved payment methods. Authentication tokens are temporary and shouldn't be cached. They're valid until the `expires_at` date returned in the response.
 *
 * @param customerId - Paddle ID of the customer entity to work with.
 */
export async function generateCustomerAuthenticationToken(
  config: ClientConfig,
  { customerId }: GenerateCustomerAuthenticationTokenParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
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
    path: `/customers/${encodePathSegment(customerId)}/auth-token`,
    operationId: "generateCustomerAuthenticationToken",
    responseDecoder: "json",
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export class CustomersAuthTokenNamespace {
  constructor(private readonly _config: ClientConfig) {}

  /**
   * Generate an authentication token for a customer
   *
   * Generates an authentication token for a customer. You can pass a generated authentication token to Paddle.js when opening a checkout to let customers work with saved payment methods. Authentication tokens are temporary and shouldn't be cached. They're valid until the `expires_at` date returned in the response.
   */
  generateCustomerAuthenticationToken(
    params: GenerateCustomerAuthenticationTokenParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof generateCustomerAuthenticationToken> {
    return generateCustomerAuthenticationToken(this._config, params, requestOptions);
  }
}

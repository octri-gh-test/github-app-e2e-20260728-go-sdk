import { CustomerPortalSession, CustomerPortalSessionCreate } from "../../types/customers";
import { Meta } from "../../types/shared";
import { CustomerId } from "../../types/shared-customer";
import type { ClientConfig } from "../../client";
import { encodePathSegment, sdkRequest } from "../../client";
import { validateItems, validatePattern } from "../../validation";

export type CreateCustomerPortalSessionParams = CustomerPortalSessionCreate & {
  customerId: CustomerId;
};

/**
 * Create a customer portal session
 *
 * Creates a customer portal session for a customer. The [customer portal](https://developer.paddle.com/concepts/customer-portal) is a secure, Paddle-hosted site that allows customers to manage their own subscriptions, payments, and account information without you having to build custom billing screens. Customers can: * View transaction history * Download invoices * Update payment methods * Manage their subscriptions including making changes or cancellations * Revise details on completed transactions You can create a customer portal session to generate authenticated links for a customer so that they're automatically signed in to the portal. It's typically used when linking to the customer portal from your app where customers are already authenticated. You can include an array of `subscription_ids` to generate authenticated portal links that let customers make changes to their subscriptions. You can use these links as part of subscription management workflows rather than building your own billing screens. Customer portal sessions are temporary and shouldn't be cached. The customer portal is fully hosted by Paddle. For security and the best customer experience, don't embed the customer portal in an iframe.
 *
 * @param customerId - Paddle ID of the customer entity to work with.
 * @param subscriptionIds - List of subscriptions to create authenticated
 *   customer portal deep links for.
 */
export async function createCustomerPortalSession(
  config: ClientConfig,
  { customerId, subscriptionIds }: CreateCustomerPortalSessionParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  /**
   * Represents a customer portal session.
   */
  data: CustomerPortalSession;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  validatePattern("customer_id", customerId, "^ctm_[a-z\\d]{26}$");

  if (subscriptionIds != null) {
    validateItems("subscription_ids", subscriptionIds, { max: 25 });
  }

  const _resp = await sdkRequest<{
    /**
     * Represents a customer portal session.
     */
    data: CustomerPortalSession;
    /**
     * Information about this response.
     */
    meta: Meta;
  }>({
    method: "POST",
    path: `/customers/${encodePathSegment(customerId)}/portal-sessions`,
    operationId: "createCustomerPortalSession",
    responseDecoder: "json",
    body: {
      subscription_ids: subscriptionIds,
    },
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export class CustomersPortalSessionsNamespace {
  constructor(private readonly _config: ClientConfig) {}

  /**
   * Create a customer portal session
   *
   * Creates a customer portal session for a customer. The [customer portal](https://developer.paddle.com/concepts/customer-portal) is a secure, Paddle-hosted site that allows customers to manage their own subscriptions, payments, and account information without you having to build custom billing screens. Customers can: * View transaction history * Download invoices * Update payment methods * Manage their subscriptions including making changes or cancellations * Revise details on completed transactions You can create a customer portal session to generate authenticated links for a customer so that they're automatically signed in to the portal. It's typically used when linking to the customer portal from your app where customers are already authenticated. You can include an array of `subscription_ids` to generate authenticated portal links that let customers make changes to their subscriptions. You can use these links as part of subscription management workflows rather than building your own billing screens. Customer portal sessions are temporary and shouldn't be cached. The customer portal is fully hosted by Paddle. For security and the best customer experience, don't embed the customer portal in an iframe.
   */
  createCustomer(
    params: CreateCustomerPortalSessionParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof createCustomerPortalSession> {
    return createCustomerPortalSession(this._config, params, requestOptions);
  }
}

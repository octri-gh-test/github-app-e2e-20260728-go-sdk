import { CheckoutDomain, CheckoutDomainVerifyPaymentMethod } from "../../types/checkout-domains";
import { Meta } from "../../types/shared";
import type { ClientConfig } from "../../client";
import { encodePathSegment, sdkRequest } from "../../client";

export type VerifyCheckoutDomainPaymentMethodParams = CheckoutDomainVerifyPaymentMethod & {
  domainId: string;
};

/**
 * Verify a payment method for a checkout domain
 *
 * Triggers payment method verification for a checkout domain. Currently supports Apple Pay only. Before verifying, the checkout domain must be in `approved` status and the domain association file must be correctly hosted.
 *
 * @param domainId - Paddle ID of the checkout domain entity to work with.
 * @param paymentMethod - Payment method to verify. Currently only apple_pay is
 *   supported.
 */
export async function verifyCheckoutDomainPaymentMethod(
  config: ClientConfig,
  { domainId, paymentMethod }: VerifyCheckoutDomainPaymentMethodParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  /**
   * Represents a checkout domain entity.
   */
  data: CheckoutDomain;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  const _resp = await sdkRequest<{
    /**
     * Represents a checkout domain entity.
     */
    data: CheckoutDomain;
    /**
     * Information about this response.
     */
    meta: Meta;
  }>({
    method: "POST",
    path: `/checkout-domains/${encodePathSegment(domainId)}/verify-payment-method`,
    operationId: "verifyCheckoutDomainPaymentMethod",
    responseDecoder: "json",
    body: {
      payment_method: paymentMethod,
    },
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export class CheckoutDomainsVerifyPaymentMethodNamespace {
  constructor(private readonly _config: ClientConfig) {}

  /**
   * Verify a payment method for a checkout domain
   *
   * Triggers payment method verification for a checkout domain. Currently supports Apple Pay only. Before verifying, the checkout domain must be in `approved` status and the domain association file must be correctly hosted.
   */
  verifyCheckoutDomainPaymentMethod(
    params: VerifyCheckoutDomainPaymentMethodParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof verifyCheckoutDomainPaymentMethod> {
    return verifyCheckoutDomainPaymentMethod(this._config, params, requestOptions);
  }
}

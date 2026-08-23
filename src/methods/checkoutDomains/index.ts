import { CheckoutDomain, CheckoutDomainApprovalStatusQuery } from "../../types/checkout-domains";
import { Meta, PaginatedMeta } from "../../types/shared";
import type { ClientConfig } from "../../client";
import { encodePathSegment, queryValue, sdkRequest, serializeHeaders } from "../../client";
import { validateRange } from "../../validation";

export interface ListCheckoutDomainsParams {
  id?: string[];
  after?: string;
  perPage?: number;
  domain?: string;
  orderBy?: string;
  status?: CheckoutDomainApprovalStatusQuery[];
  skipCount?: string;
}

/**
 * List checkout domains
 *
 * Returns a paginated list of checkout domains submitted for your account. Use the query parameters to page through results.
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
 * @param domain - Filter results to include the specified fully qualified domain
 *   name (FQDN), its ancestors, and any of its subdomains. For example, if you
 *   provide `app.example.com`, the results include `app.example.com`,
 *   `example.com` and any subdomains such as `cool.app.example.com`.
 * @param orderBy - Order returned entities by the specified field and direction
 *   (`[ASC]` or `[DESC]`). For example, `?order_by=id[ASC]`. Valid fields for
 *   ordering: `id`, `created_at`, and `updated_at`.
 * @param status - Return entities that match the specified status. Use a
 *   comma-separated list to specify multiple status values.
 * @param skipCount - Set to `true` to skip the count query on list operations.
 *   When set, `meta.pagination.estimated_total` returns `-1` instead of an exact
 *   count.
 */
export async function listCheckoutDomains(
  config: ClientConfig,
  { id, after, perPage, domain, orderBy, status, skipCount }: ListCheckoutDomainsParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  data: CheckoutDomain[];
  /**
   * Information about this response.
   */
  meta: PaginatedMeta;
}> {
  if (perPage != null) {
    validateRange("per_page", perPage, { max: 200 });
  }

  const _resp = await sdkRequest<{
    data: CheckoutDomain[];
    /**
     * Information about this response.
     */
    meta: PaginatedMeta;
  }>({
    method: "GET",
    path: `/checkout-domains`,
    operationId: "listCheckoutDomains",
    responseDecoder: "json",
    query: {
      id: queryValue(id, "form", false),
      after: queryValue(after, "form", false),
      per_page: queryValue(perPage, "form", false),
      domain: queryValue(domain, "form", false),
      order_by: queryValue(orderBy, "form", false),
      status: queryValue(status, "form", false),
    },
    headers: serializeHeaders({ "Skip-Count": skipCount }),
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export interface GetCheckoutDomainParams {
  domainId: string;
}

/**
 * Get a checkout domain
 *
 * Returns a checkout domain using its ID. The response includes the domain's approval status and payment method verification details.
 *
 * @param domainId - Paddle ID of the checkout domain entity to work with.
 */
export async function getCheckoutDomain(
  config: ClientConfig,
  { domainId }: GetCheckoutDomainParams,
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
    method: "GET",
    path: `/checkout-domains/${encodePathSegment(domainId)}`,
    operationId: "getCheckoutDomain",
    responseDecoder: "json",
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export interface DeleteCheckoutDomainParams {
  domainId: string;
}

/**
 * Delete a checkout domain
 *
 * Deletes a checkout domain using its ID. Deleted checkout domains are no longer able to be used to load checkouts for your account.
 *
 * @param domainId - Paddle ID of the checkout domain entity to work with.
 */
export async function deleteCheckoutDomain(
  config: ClientConfig,
  { domainId }: DeleteCheckoutDomainParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<void> {
  const _resp = await sdkRequest<void>({
    method: "DELETE",
    path: `/checkout-domains/${encodePathSegment(domainId)}`,
    operationId: "deleteCheckoutDomain",
    responseDecoder: "empty",
    config,
    signal: requestOptions?.signal,
  });
  void _resp.data;
  return;
}

export * from "./verifyPaymentMethod";
import { CheckoutDomainsVerifyPaymentMethodNamespace } from "./verifyPaymentMethod";

export class CheckoutDomainsNamespace {
  readonly verifyPaymentMethod: CheckoutDomainsVerifyPaymentMethodNamespace;

  constructor(private readonly _config: ClientConfig) {
    this.verifyPaymentMethod = new CheckoutDomainsVerifyPaymentMethodNamespace(this._config);
  }

  /**
   * List checkout domains
   *
   * Returns a paginated list of checkout domains submitted for your account. Use the query parameters to page through results.
   */
  list(
    params: ListCheckoutDomainsParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof listCheckoutDomains> {
    return listCheckoutDomains(this._config, params, requestOptions);
  }
  /**
   * Get a checkout domain
   *
   * Returns a checkout domain using its ID. The response includes the domain's approval status and payment method verification details.
   */
  get(
    params: GetCheckoutDomainParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof getCheckoutDomain> {
    return getCheckoutDomain(this._config, params, requestOptions);
  }
  /**
   * Delete a checkout domain
   *
   * Deletes a checkout domain using its ID. Deleted checkout domains are no longer able to be used to load checkouts for your account.
   */
  delete(
    params: DeleteCheckoutDomainParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof deleteCheckoutDomain> {
    return deleteCheckoutDomain(this._config, params, requestOptions);
  }
}

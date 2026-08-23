import { CheckoutDomain, CheckoutDomainApprovalStatusQuery } from "../../types/checkout-domains";
import { Meta, PaginatedMeta } from "../../types/shared";
export interface ListCheckoutDomainsParams {
    id?: string[];
    after?: string;
    perPage?: number;
    domain?: string;
    orderBy?: string;
    status?: CheckoutDomainApprovalStatusQuery[];
}
/**
 * List checkout domains
 *
 * Returns a paginated list of checkout domains submitted for your account. Use the
 * query parameters to page through results.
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
 */
export declare function listCheckoutDomains({ id, after, perPage, domain, orderBy, status }: ListCheckoutDomainsParams): Promise<{
    data: CheckoutDomain[];
    /**
     * Information about this response.
     */
    meta: PaginatedMeta;
}>;
export interface GetCheckoutDomainParams {
    domainId: string;
}
/**
 * Get a checkout domain
 *
 * Returns a checkout domain using its ID. The response includes the domain's
 * approval status and payment method verification details.
 *
 * @param domainId - Paddle ID of the checkout domain entity to work with.
 */
export declare function getCheckoutDomain({ domainId }: GetCheckoutDomainParams): Promise<{
    /**
     * Represents a checkout domain entity.
     */
    data: CheckoutDomain;
    /**
     * Information about this response.
     */
    meta: Meta;
}>;
export interface DeleteCheckoutDomainParams {
    domainId: string;
}
/**
 * Delete a checkout domain
 *
 * Deletes a checkout domain using its ID. Deleted checkout domains are no longer
 * able to be used to load checkouts for your account.
 *
 * @param domainId - Paddle ID of the checkout domain entity to work with.
 */
export declare function deleteCheckoutDomain({ domainId }: DeleteCheckoutDomainParams): Promise<any>;
export * from "./verifyPaymentMethod";

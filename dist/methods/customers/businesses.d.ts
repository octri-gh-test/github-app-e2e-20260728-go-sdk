import { StatusQuery } from "../../types/shared-status";
import { Business } from "../../types/shared-business";
import { Meta, PaginatedMeta } from "../../types/shared";
import { CustomerId } from "../../types/shared-customer";
import { BusinessCreate, BusinessUpdate } from "../../types/customers";
export interface ListBusinessesParams {
    customerId: CustomerId;
    id?: string[];
    after?: string;
    perPage?: number;
    orderBy?: string;
    status?: StatusQuery[];
    search?: string;
}
/**
 * List businesses for a customer
 *
 * Returns a paginated list of businesses for a customer. Use the query parameters
 * to page through results. By default, Paddle returns businesses that are
 * `active`. Use the `status` query parameter to return businesses that are
 * archived.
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
 */
export declare function listBusinesses({ customerId, id, after, perPage, orderBy, status, search }: ListBusinessesParams): Promise<{
    data: Business[];
    /**
     * Information about this response.
     */
    meta: PaginatedMeta;
}>;
export type CreateBusinessParams = BusinessCreate & {
    customerId: CustomerId;
};
/**
 * Create a business for a customer
 *
 * Creates a new business for a customer. If successful, your response includes a
 * copy of the new business entity.
 *
 * @param customerId - Paddle ID of the customer entity to work with.
 * @param name - Name of this business.
 * @param companyNumber - Company number for this business.
 * @param taxIdentifier - Tax or VAT Number for this business.
 * @param contacts - List of contacts related to this business, typically used
 *   for sending invoices.
 * @param customData - Your own structured key-value data.
 * @param importMeta - Import information for this entity. `null` if this entity
 *   is not imported.
 */
export declare function createBusiness({ customerId, name, id, companyNumber, taxIdentifier, contacts, customData, importMeta }: CreateBusinessParams): Promise<{
    /**
     * Represents a business entity.
     */
    data: Business;
    /**
     * Information about this response.
     */
    meta: Meta;
}>;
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
export declare function getBusiness({ businessId, customerId }: GetBusinessParams): Promise<{
    /**
     * Represents a business entity.
     */
    data: Business;
    /**
     * Information about this response.
     */
    meta: Meta;
}>;
export type UpdateBusinessParams = BusinessUpdate & {
    businessId: string;
    customerId: CustomerId;
};
/**
 * Update a business for a customer
 *
 * Updates a business for a customer using its ID and related customer ID. If
 * successful, your response includes a copy of the updated business entity.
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
export declare function updateBusiness({ businessId, customerId, name, companyNumber, taxIdentifier, status, contacts, customData }: UpdateBusinessParams): Promise<{
    /**
     * Represents a business entity.
     */
    data: Business;
    /**
     * Information about this response.
     */
    meta: Meta;
}>;

import { StatusQuery } from "../../types/shared-status";
import { Address } from "../../types/shared-address";
import { Meta, PaginatedMeta } from "../../types/shared";
import { CustomerId } from "../../types/shared-customer";
import { AddressCreate, AddressUpdate } from "../../types/customers";
export interface ListAddressesParams {
    customerId: CustomerId;
    id?: string[];
    after?: string;
    perPage?: number;
    orderBy?: string;
    status?: StatusQuery[];
    search?: string;
}
/**
 * Lists every address associated with the selected customer.
 *
 * Returns a paginated list of addresses for a customer. Use the query parameters
 * to page through results. By default, Paddle returns addresses that are `active`.
 * Use the `status` query parameter to return addresses that are archived.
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
 * @param search - Return entities that match a search query. Searches all fields
 *   except `status`, `created_at`, and `updated_at`.
 */
export declare function listAddresses({ customerId, id, after, perPage, orderBy, status, search }: ListAddressesParams): Promise<{
    data: Address[];
    /**
     * Information about this response.
     */
    meta: PaginatedMeta;
}>;
export type CreateAddressParams = AddressCreate & {
    customerId: CustomerId;
};
/**
 * Create an address for a customer
 *
 * Creates a new address for a customer. For tax calculation, fraud prevention, and
 * compliance purposes, you must include a `postal_code` when creating addresses
 * for some countries. For example, ZIP codes in the USA and postcodes in the UK.
 * See: [Supported
 * countries](https://developer.paddle.com/concepts/sell/supported-countries-locales)
 * If successful, your response includes a copy of the new address entity.
 *
 * @param customerId - Paddle ID of the customer entity to work with.
 * @param countryCode - Supported two-letter ISO 3166-1 alpha-2 country code for
 *   this address.
 * @param description - Memorable description for this address.
 * @param firstLine - First line of this address.
 * @param secondLine - Second line of this address.
 * @param city - City of this address.
 * @param postalCode - ZIP or postal code of this address. Required for some
 *   countries.
 * @param region - State, county, or region of this address.
 * @param customData - Your own structured key-value data.
 * @param importMeta - Import information for this entity. `null` if this entity
 *   is not imported.
 */
export declare function createAddress({ customerId, countryCode, id, description, firstLine, secondLine, city, postalCode, region, customData, importMeta }: CreateAddressParams): Promise<{
    /**
     * Represents an address entity.
     */
    data: Address;
    /**
     * Information about this response.
     */
    meta: Meta;
}>;
export interface GetAddressParams {
    addressId: string;
    customerId: CustomerId;
}
/**
 * Get an address for a customer
 *
 * Returns an address for a customer using its ID and related customer ID.
 *
 * @param addressId - Paddle ID of the address entity to work with.
 * @param customerId - Paddle ID of the customer entity to work with.
 */
export declare function getAddress({ addressId, customerId }: GetAddressParams): Promise<{
    /**
     * Represents an address entity.
     */
    data: Address;
    /**
     * Information about this response.
     */
    meta: Meta;
}>;
export type UpdateAddressParams = AddressUpdate & {
    addressId: string;
    customerId: CustomerId;
};
/**
 * Update an address for a customer
 *
 * Updates an address for a customer using its ID and related customer ID. If
 * successful, your response includes a copy of the updated address entity.
 *
 * @param addressId - Paddle ID of the address entity to work with.
 * @param customerId - Paddle ID of the customer entity to work with.
 * @param description - Memorable description for this address.
 * @param firstLine - First line of this address.
 * @param secondLine - Second line of this address.
 * @param city - City of this address.
 * @param postalCode - ZIP or postal code of this address. Required for some
 *   countries.
 * @param region - State, county, or region of this address.
 * @param countryCode - Supported two-letter ISO 3166-1 alpha-2 country code for
 *   this address.
 * @param customData - Your own structured key-value data.
 * @param status - Whether this entity can be used in Paddle.
 */
export declare function updateAddress({ addressId, customerId, description, firstLine, secondLine, city, postalCode, region, countryCode, customData, status }: UpdateAddressParams): Promise<{
    /**
     * Represents an address entity.
     */
    data: Address;
    /**
     * Information about this response.
     */
    meta: Meta;
}>;

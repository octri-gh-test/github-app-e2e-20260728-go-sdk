import type { CreatedAt, CustomData, ImportMeta, UpdatedAt } from "./shared";
import type { CountryCode } from "./shared-country";
import type { CustomerId } from "./shared-customer";
import type { Status } from "./shared-status";
/**
 * Represents an address entity.
 */
export interface Address {
    id: AddressId;
    /**
     * Paddle ID for the customer related to this address, prefixed with `cus_`.
     */
    customerId: CustomerId;
    description: AddressDescription | null;
    firstLine: AddressFirstLine | null;
    secondLine: AddressSecondLine | null;
    city: AddressCity | null;
    postalCode: AddressPostalCode | null;
    region: AddressRegion | null;
    /**
     * Supported two-letter ISO 3166-1 alpha-2 country code for this address.
     */
    countryCode: CountryCode;
    /**
     * Your own structured key-value data.
     */
    customData: CustomData | null;
    status: Status;
    createdAt: CreatedAt;
    updatedAt: UpdatedAt;
    importMeta: ImportMeta | null;
}
export type AddressCity = string;
export type AddressDescription = string;
export type AddressFirstLine = string;
export type AddressId = string;
export type AddressPostalCode = string;
/**
 * Represents an address entity when previewing addresses.
 */
export interface AddressPreview {
    /**
     * ZIP or postal code of this address. Include for more accurate tax calculations.
     */
    postalCode: string | null;
    /**
     * Supported two-letter ISO 3166-1 alpha-2 country code for this address.
     */
    countryCode: CountryCode;
}
export type AddressRegion = string;
export type AddressSecondLine = string;

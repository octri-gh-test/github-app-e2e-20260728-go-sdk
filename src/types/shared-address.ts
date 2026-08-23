import type { CreatedAt, CustomData, ImportMeta, UpdatedAt } from "./shared";

import type { CountryCode } from "./shared-country";

import type { CustomerId } from "./shared-customer";

import type { Status } from "./shared-status";

/**
 * Represents an address entity.
 */
export interface Address {
  /**
   * Required API value serialized in the `id` wire field.
   */
  id: AddressId;
  /**
   * Paddle ID for the customer related to this address, prefixed with `cus_`.
   */
  customerId: CustomerId;
  /**
   * Required API value serialized in the `description` wire field.
   */
  description: AddressDescription | null;
  /**
   * Required API value serialized in the `first_line` wire field.
   */
  firstLine: AddressFirstLine | null;
  /**
   * Required API value serialized in the `second_line` wire field.
   */
  secondLine: AddressSecondLine | null;
  /**
   * Required API value serialized in the `city` wire field.
   */
  city: AddressCity | null;
  /**
   * Required API value serialized in the `postal_code` wire field.
   */
  postalCode: AddressPostalCode | null;
  /**
   * Required API value serialized in the `region` wire field.
   */
  region: AddressRegion | null;
  /**
   * Supported two-letter ISO 3166-1 alpha-2 country code for this address.
   */
  countryCode: CountryCode;
  /**
   * Your own structured key-value data.
   */
  customData: CustomData | null;
  /**
   * Required API value serialized in the `status` wire field.
   */
  status: Status;
  /**
   * Required API value serialized in the `created_at` wire field.
   */
  createdAt: CreatedAt;
  /**
   * Required API value serialized in the `updated_at` wire field.
   */
  updatedAt: UpdatedAt;
  /**
   * Required API value serialized in the `import_meta` wire field.
   */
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

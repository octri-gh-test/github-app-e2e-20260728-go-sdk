import type {
  CreatedAt,
  CustomData,
  Duration2,
  DurationInterval,
  ImportMeta,
  UnitPriceOverride,
  UpdatedAt,
} from "./shared";

import type { CatalogType } from "./shared-catalog";

import type { CountryCode } from "./shared-country";

import type { Money, MoneyOptionalCurrency } from "./shared-money";

import type { ProductId } from "./shared-product";

import type { Status } from "./shared-status";

import type { TaxMode } from "./shared-tax";

/**
 * Represents a price entity.
 */
export interface Price {
  /**
   * Required API value serialized in the `id` wire field.
   */
  id: PriceId;
  /**
   * Paddle ID for the product that this price is for, prefixed with `pro_`.
   */
  productId: ProductId;
  /**
   * Internal description for this price, not shown to customers. Typically notes for your team.
   */
  description: string;
  /**
   * Required API value serialized in the `type` wire field.
   */
  type: CatalogType;
  /**
   * Required API value serialized in the `name` wire field.
   */
  name: PriceName | null;
  /**
   * How often this price should be charged. `null` if price is non-recurring (one-time).
   */
  billingCycle: Duration2 | null;
  /**
   * Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.
   */
  trialPeriod: PriceTrialDuration | null;
  /**
   * Required API value serialized in the `tax_mode` wire field.
   */
  taxMode: TaxMode;
  /**
   * Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.
   */
  unitPrice: Money;
  /**
   * List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.
   */
  unitPriceOverrides: UnitPriceOverride[];
  /**
   * Limits on how many times the related product can be purchased at this price. Useful for discount campaigns.
   */
  quantity: PriceQuantity;
  /**
   * Required API value serialized in the `status` wire field.
   */
  status: Status;
  /**
   * Your own structured key-value data.
   */
  customData: CustomData | null;
  /**
   * Import information for this entity. `null` if this entity is not imported.
   */
  importMeta: ImportMeta | null;
  /**
   * Required API value serialized in the `created_at` wire field.
   */
  createdAt: CreatedAt;
  /**
   * Required API value serialized in the `updated_at` wire field.
   */
  updatedAt: UpdatedAt;
}

export type PriceId = string;

export type PriceName = string;

/**
 * Typed representation of the `PriceQuantity` API schema.
 */
export interface PriceQuantity {
  /**
   * Minimum quantity of the product related to this price that can be bought. Required if `maximum` set.
   */
  minimum: number;
  /**
   * Maximum quantity of the product related to this price that can be bought. Required if `minimum` set. Must be greater than or equal to the `minimum` value.
   */
  maximum: number;
}

export type PriceRequiresPaymentMethod = boolean;

/**
 * Typed representation of the `PriceTrialDuration` API schema.
 */
export interface PriceTrialDuration {
  /**
   * Unit of time.
   */
  interval: DurationInterval;
  /**
   * Amount of time.
   */
  frequency: number;
  /**
   * Required API value serialized in the `requires_payment_method` wire field.
   */
  requiresPaymentMethod: PriceRequiresPaymentMethod;
  /**
   * Trial price. Customers are billed this amount for the duration of the trial period. Applies to all customers except those in countries with `unit_price_overrides`. If `null`, customers are not charged during the trial.
   */
  unitPrice?: MoneyOptionalCurrency | null;
  /**
   * List of unit price overrides for trial pricing. Use to override base trial price with a custom trial price and currency for a country or group of countries.
   */
  unitPriceOverrides?: PriceTrialUnitPriceOverride[];
}

/**
 * Override price for the trial period. Customers located in the listed countries are charged the override price during the trial.
 */
export interface PriceTrialUnitPriceOverride {
  /**
   * Supported two-letter ISO 3166-1 alpha-2 country code. Customers located in the listed countries are charged the override price.
   */
  countryCodes: CountryCode[];
  /**
   * Override price. This price applies to customers located in the countries for this unit price override.
   */
  unitPrice: MoneyOptionalCurrency;
}

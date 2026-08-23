import type { CreatedAt, CustomData, ImportMeta, UnitPriceOverride, UpdatedAt } from "./shared";
import type { CatalogType } from "./shared-catalog";
import type { Duration, DurationInterval } from "./shared-duration";
import type { Money, MoneyOptionalCurrency } from "./shared-money";
import type { PriceId, PriceName, PriceQuantity, PriceRequiresPaymentMethod, PriceTrialDuration, PriceTrialUnitPriceOverride } from "./shared-price";
import type { Product, ProductId } from "./shared-product";
import type { Status } from "./shared-status";
import type { TaxMode } from "./shared-tax";
/**
 * Represents a price entity when creating prices.
 */
export interface PriceCreate {
    id?: PriceId;
    /**
     * Internal description for this price, not shown to customers. Typically notes for your team.
     */
    description: string;
    /**
     * Type of item. Standard items are considered part of your catalog and are shown in the Paddle dashboard. If omitted, defaults to `standard`.
     */
    type?: CatalogType;
    name?: PriceName | null;
    /**
     * Paddle ID for the product that this price is for, prefixed with `pro_`.
     */
    productId: ProductId;
    /**
     * How often this price should be charged. `null` if price is non-recurring (one-time). If omitted, defaults to `null`.
     */
    billingCycle?: Duration | null;
    /**
     * Trial period for the product related to this price. The billing cycle begins once the trial period is over.
     * `null` for no trial period. Requires `billing_cycle`. If omitted, defaults to `null`.
     */
    trialPeriod?: PriceTrialDurationCreate | null;
    /**
     * How tax is calculated for this price. If omitted, defaults to `account_setting`.
     */
    taxMode?: TaxMode;
    /**
     * Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.
     */
    unitPrice: Money;
    /**
     * List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.
     */
    unitPriceOverrides?: UnitPriceOverride[];
    /**
     * Limits on how many times the related product can be purchased at this price. Useful for discount campaigns. If omitted, defaults to 1-100.
     */
    quantity?: PriceQuantity;
    /**
     * Your own structured key-value data.
     */
    customData?: CustomData | null;
    /**
     * Import information for this entity. `null` if this entity is not imported.
     */
    importMeta?: ImportMeta | null;
}
export type PriceIncludeEnum = "product";
/**
 * Represents a price entity with included entities.
 */
export interface PriceIncludes {
    id: PriceId;
    /**
     * Paddle ID for the product that this price is for, prefixed with `pro_`.
     */
    productId: ProductId;
    /**
     * Internal description for this price, not shown to customers. Typically notes for your team.
     */
    description: string;
    type: CatalogType;
    name: PriceName | null;
    /**
     * How often this price should be charged. `null` if price is non-recurring (one-time).
     */
    billingCycle: Duration | null;
    /**
     * Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.
     */
    trialPeriod: PriceTrialDuration | null;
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
    status: Status;
    /**
     * Your own structured key-value data.
     */
    customData: CustomData | null;
    /**
     * Import information for this entity. `null` if this entity is not imported.
     */
    importMeta: ImportMeta | null;
    createdAt: CreatedAt;
    updatedAt: UpdatedAt;
    /**
     * Related product for this price. Returned when the `include` parameter is used with the `product` value.
     */
    product?: Product;
}
export type PriceListIncludeEnum = "product";
/**
 * Price Trial Duration
 */
export interface PriceTrialDurationCreate {
    /**
     * Unit of time.
     */
    interval: DurationInterval;
    /**
     * Amount of time.
     */
    frequency: number;
    requiresPaymentMethod?: PriceRequiresPaymentMethod;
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
 * Price Trial Duration
 */
export interface PriceTrialDurationUpdate {
    /**
     * Unit of time.
     */
    interval?: DurationInterval;
    /**
     * Amount of time.
     */
    frequency?: number;
    requiresPaymentMethod?: PriceRequiresPaymentMethod;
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
 * Represents a price entity when updating prices.
 */
export interface PriceUpdate {
    /**
     * Internal description for this price, not shown to customers. Typically notes for your team.
     */
    description?: string;
    type?: CatalogType;
    name?: PriceName | null;
    /**
     * How often this price should be charged. `null` if price is non-recurring (one-time).
     */
    billingCycle?: Duration | null;
    /**
     * Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.
     */
    trialPeriod?: PriceTrialDurationUpdate | null;
    taxMode?: TaxMode;
    /**
     * Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.
     */
    unitPrice?: Money;
    /**
     * List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.
     */
    unitPriceOverrides?: UnitPriceOverride[];
    /**
     * Limits on how many times the related product can be purchased at this price. Useful for discount campaigns.
     */
    quantity?: PriceQuantity;
    /**
     * Whether this entity can be used in Paddle.
     */
    status?: Status;
    /**
     * Your own structured key-value data.
     */
    customData?: CustomData | null;
}
/**
 * Represents a price entity with included entities, including product collections.
 */
export interface PriceWithProductCollectionIncludes {
    id: PriceId;
    /**
     * Paddle ID for the product that this price is for, prefixed with `pro_`.
     */
    productId: ProductId;
    /**
     * Internal description for this price, not shown to customers. Typically notes for your team.
     */
    description: string;
    type: CatalogType;
    name: PriceName | null;
    /**
     * How often this price should be charged. `null` if price is non-recurring (one-time).
     */
    billingCycle: Duration | null;
    /**
     * Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.
     */
    trialPeriod: PriceTrialDuration | null;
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
    status: Status;
    /**
     * Your own structured key-value data.
     */
    customData: CustomData | null;
    /**
     * Import information for this entity. `null` if this entity is not imported.
     */
    importMeta: ImportMeta | null;
    createdAt: CreatedAt;
    updatedAt: UpdatedAt;
    /**
     * Related product for this price. Returned when the `include` parameter is used with the `product` value.
     */
    product?: Product;
}

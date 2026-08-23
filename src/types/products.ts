import type { CreatedAt, CustomData, EmptyString, ImageUrl, ImportMeta, UpdatedAt } from "./shared";

import type { CatalogType } from "./shared-catalog";

import type { Price } from "./shared-price";

import type { ProductId, ProductName } from "./shared-product";

import type { Status } from "./shared-status";

import type { TaxCategory } from "./shared-tax";

/**
 * Represents a product entity when creating products.
 */
export interface ProductCreate {
  /**
   * Optional API value serialized in the `id` wire field.
   */
  id?: ProductId;
  /**
   * Name of this product.
   */
  name: string;
  /**
   * Short description for this product.
   */
  description?: string | null;
  /**
   * Type of item. Standard items are considered part of your catalog and are shown in the Paddle dashboard. If omitted, defaults to `standard`.
   */
  type?: CatalogType;
  /**
   * Tax category for this product. Used for charging the correct rate of tax. Selected tax category must be enabled on your Paddle account.
   */
  taxCategory: TaxCategory;
  /**
   * Image for this product. Included in the checkout and on some customer documents.
   */
  imageUrl?: ImageUrl | null | EmptyString;
  /**
   * Your own structured key-value data.
   */
  customData?: CustomData | null;
  /**
   * Import information for this entity. `null` if this entity is not imported.
   */
  importMeta?: ImportMeta | null;
}

export type ProductIncludeEnum = "prices" | (string & {});

/**
 * Represents a product entity with included entities.
 */
export interface ProductIncludes {
  /**
   * Required API value serialized in the `id` wire field.
   */
  id: ProductId;
  /**
   * Name of this product.
   */
  name: ProductName;
  /**
   * Short description for this product.
   */
  description: string | null;
  /**
   * Required API value serialized in the `type` wire field.
   */
  type: CatalogType;
  /**
   * Tax category for this product. Used for charging the correct rate of tax. Selected tax category must be enabled on your Paddle account.
   */
  taxCategory: TaxCategory;
  /**
   * Image for this product. Included in the checkout and on some customer documents.
   */
  imageUrl: ImageUrl | null | EmptyString;
  /**
   * Your own structured key-value data.
   */
  customData: CustomData | null;
  /**
   * Required API value serialized in the `status` wire field.
   */
  status: Status;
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
  /**
   * Prices for this product. Returned when the `include` parameter is used with the `prices` value.
   */
  prices?: Price[];
}

/**
 * Represents a product entity when updating products.
 */
export interface ProductUpdate {
  /**
   * Name of this product.
   */
  name?: string;
  /**
   * Short description for this product.
   */
  description?: string | null;
  /**
   * Optional API value serialized in the `type` wire field.
   */
  type?: CatalogType;
  /**
   * Tax category for this product. Used for charging the correct rate of tax. Selected tax category must be enabled on your Paddle account.
   */
  taxCategory?: TaxCategory;
  /**
   * Image for this product. Included in the checkout and on some customer documents.
   */
  imageUrl?: ImageUrl | null | EmptyString;
  /**
   * Your own structured key-value data.
   */
  customData?: CustomData | null;
  /**
   * Whether this entity can be used in Paddle.
   */
  status?: Status;
}

export type TaxCategoryQueryEnum =
  | "digital-goods"
  | "ebooks"
  | "implementation-services"
  | "professional-services"
  | "saas"
  | "software-programming-services"
  | "standard"
  | "training-services"
  | "website-hosting"
  | (string & {});

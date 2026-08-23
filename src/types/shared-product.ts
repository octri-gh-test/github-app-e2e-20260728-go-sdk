import type { CreatedAt, CustomData, EmptyString, ImageUrl, ImportMeta, UpdatedAt } from "./shared";

import type { CatalogType } from "./shared-catalog";

import type { Status } from "./shared-status";

import type { TaxCategory } from "./shared-tax";

/**
 * Represents a product entity.
 */
export interface Product {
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
}

export type ProductId = string;

export type ProductName = string;

/**
 * Represents a product (preview) entity.
 */
export interface ProductPreview {
  /**
   * Unique Paddle ID for this product, prefixed with `pro_`.
   * The value is null for custom products being previewed.
   */
  id: ProductId | null;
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
}

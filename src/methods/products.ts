import { ProductCreate, ProductIncludeEnum, ProductIncludes, ProductUpdate, TaxCategoryQueryEnum } from "../types/products";
import { StatusQuery } from "../types/shared-status";
import { Meta, PaginatedMeta } from "../types/shared";
import { CatalogTypeQueryEnum } from "../types/shared-catalog";
import { Product } from "../types/shared-product";
import { sdkRequest } from "../client";
import { validateEnum, validateLength, validatePattern, validateRange } from "../validation";

export interface ListProductsParams {
  id?: string[];
  after?: string;
  perPage?: number;
  include?: ProductIncludeEnum[];
  orderBy?: string;
  status?: StatusQuery[];
  taxCategory?: TaxCategoryQueryEnum[];
  type?: CatalogTypeQueryEnum;
}

/**
 * List products
 *
 * Returns a paginated list of products. Use the query parameters to page through
 * results. By default, Paddle returns products that are `active`. Use the `status`
 * query parameter to return products that are archived. Use the `include`
 * parameter to include related price entities in the response.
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
 * @param include - Include related entities in the response. Use a
 *   comma-separated list to specify multiple entities.
 * @param orderBy - Order returned entities by the specified field and direction
 *   (`[ASC]` or `[DESC]`). For example, `?order_by=id[ASC]`. Valid fields for
 *   ordering: `created_at`, `custom_data`, `description`, `id`, `image_url`,
 *   `name`, `status`, `tax_category`, and `updated_at`.
 * @param status - Return entities that match the specified status. Use a
 *   comma-separated list to specify multiple status values.
 * @param taxCategory - Return entities that match the specified tax category.
 *   Use a comma-separated list to specify multiple tax categories.
 * @param type_ - Return items that match the specified type.
 */
export async function listProducts({ id, after, perPage, include, orderBy, status, taxCategory, type: type_ }: ListProductsParams): Promise<{
  data: ProductIncludes[];
  /**
   * Information about this response.
   */
  meta: PaginatedMeta;
}> {
  if (perPage != null) {
    validateRange("per_page", perPage, { max: 200 });
  }

  if (type_ != null) {
    validateEnum("type", type_, ["custom", "standard"] as const);
  }

  const _resp = await sdkRequest<{
  data: ProductIncludes[];
  /**
   * Information about this response.
   */
  meta: PaginatedMeta;
}>({
    method: "GET",
    path: `/products`,
    operationId: "listProducts",
    query: {
      "id": id,
      "after": after,
      "per_page": perPage,
      "include": include,
      "order_by": orderBy,
      "status": status,
      "tax_category": taxCategory,
      "type": type_,
    },
  });
  return _resp.data;
}

export type CreateProductParams = ProductCreate & {};

/**
 * Create a product
 *
 * Creates a new product. Paddle does not upload product images to a CDN. For
 * `image_url`, you should host images on an HTTPS server that's publicly
 * accessible. We recommend using square images (`1:1` ratio). If successful, your
 * response includes a copy of the new product entity.
 *
 * @param name - Name of this product.
 * @param taxCategory - Tax category for this product. Used for charging the
 *   correct rate of tax. Selected tax category must be enabled on your Paddle
 *   account.
 * @param description - Short description for this product.
 * @param type_ - Type of item. Standard items are considered part of your
 *   catalog and are shown in the Paddle dashboard. If omitted, defaults to
 *   `standard`.
 * @param imageUrl - Image for this product. Included in the checkout and on some
 *   customer documents.
 * @param customData - Your own structured key-value data.
 * @param importMeta - Import information for this entity. `null` if this entity
 *   is not imported.
 */
export async function createProduct({ name, taxCategory, id, description, type: type_, imageUrl, customData, importMeta }: CreateProductParams): Promise<{
  /**
   * Represents a product entity.
   */
  data: Product;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  validateLength("name", name, { min: 1, max: 200 });
  validatePattern("name", name, ".*\\S.*");

  validateEnum("tax_category", taxCategory, ["digital-goods", "ebooks", "implementation-services", "professional-services", "saas", "software-programming-services", "standard", "training-services", "website-hosting"] as const);

  if (description != null) {
    validateLength("description", description, { max: 2048 });
  }

  const _resp = await sdkRequest<{
  /**
   * Represents a product entity.
   */
  data: Product;
  /**
   * Information about this response.
   */
  meta: Meta;
}>({
    method: "POST",
    path: `/products`,
    operationId: "createProduct",
    body: {
      name,
      tax_category: taxCategory,
      id,
      description,
      type: type_,
      image_url: imageUrl,
      custom_data: customData,
      import_meta: importMeta,
    },
  });
  return _resp.data;
}

export interface GetProductParams {
  productId: string;
  include?: ProductIncludeEnum[];
}

/**
 * Get a product
 *
 * Returns a product using its ID. Use the `include` parameter to include related
 * price entities in the response.
 *
 * @param productId - Paddle ID of the product entity to work with.
 * @param include - Include related entities in the response. Use a
 *   comma-separated list to specify multiple entities.
 */
export async function getProduct({ productId, include }: GetProductParams): Promise<{
  /**
   * Represents a product entity with included entities.
   */
  data: ProductIncludes;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  const _resp = await sdkRequest<{
  /**
   * Represents a product entity with included entities.
   */
  data: ProductIncludes;
  /**
   * Information about this response.
   */
  meta: Meta;
}>({
    method: "GET",
    path: `/products/${encodeURIComponent(String(productId))}`,
    operationId: "getProduct",
    query: {
      "include": include,
    },
  });
  return _resp.data;
}

export type UpdateProductParams = ProductUpdate & {
  productId: string;
};

/**
 * Update a product
 *
 * Updates a product using its ID. Paddle does not upload product images to a CDN.
 * For `image_url`, you should host images on an HTTPS server that's publicly
 * accessible. We recommend using square images (`1:1` ratio). If successful, your
 * response includes a copy of the updated product entity.
 *
 * @param productId - Paddle ID of the product entity to work with.
 * @param name - Name of this product.
 * @param description - Short description for this product.
 * @param taxCategory - Tax category for this product. Used for charging the
 *   correct rate of tax. Selected tax category must be enabled on your Paddle
 *   account.
 * @param imageUrl - Image for this product. Included in the checkout and on some
 *   customer documents.
 * @param customData - Your own structured key-value data.
 * @param status - Whether this entity can be used in Paddle.
 */
export async function updateProduct({ productId, name, description, type: type_, taxCategory, imageUrl, customData, status }: UpdateProductParams): Promise<{
  /**
   * Represents a product entity.
   */
  data: Product;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  if (name != null) {
    validateLength("name", name, { min: 1, max: 200 });
    validatePattern("name", name, ".*\\S.*");
  }

  if (description != null) {
    validateLength("description", description, { max: 2048 });
  }

  if (taxCategory != null) {
    validateEnum("tax_category", taxCategory, ["digital-goods", "ebooks", "implementation-services", "professional-services", "saas", "software-programming-services", "standard", "training-services", "website-hosting"] as const);
  }

  if (status != null) {
    validateEnum("status", status, ["active", "archived"] as const);
  }

  const _resp = await sdkRequest<{
  /**
   * Represents a product entity.
   */
  data: Product;
  /**
   * Information about this response.
   */
  meta: Meta;
}>({
    method: "PATCH",
    path: `/products/${encodeURIComponent(String(productId))}`,
    operationId: "updateProduct",
    body: {
      name,
      description,
      type: type_,
      tax_category: taxCategory,
      image_url: imageUrl,
      custom_data: customData,
      status,
    },
  });
  return _resp.data;
}

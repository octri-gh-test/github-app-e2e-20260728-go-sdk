import {
  TransactionCreate,
  TransactionIncludeQuery,
  TransactionIncludes,
  TransactionOriginQuery,
  TransactionStatusQuery,
  UpdateTransaction,
} from "../../types/transactions";
import { CollectionMode, Meta, PaginatedMeta } from "../../types/shared";
import type { ClientConfig } from "../../client";
import { encodePathSegment, queryValue, sdkRequest, serializeHeaders, toWire } from "../../client";
import { validateItems, validatePattern, validateRange } from "../../validation";

export interface ListTransactionsParams {
  include?: TransactionIncludeQuery[];
  id?: string[];
  after?: string;
  billedAt?: string;
  collectionMode?: CollectionMode;
  createdAt?: string;
  customerId?: string[];
  invoiceNumber?: string[];
  origin?: TransactionOriginQuery[];
  orderBy?: string;
  status?: TransactionStatusQuery[];
  subscriptionId?: string[] | null;
  perPage?: number;
  updatedAt?: string;
  skipCount?: string;
}

/**
 * List transactions
 *
 * Returns a paginated list of transactions. Use the query parameters to page through results. Use the `include` parameter to include related entities in the response.
 *
 * @param include - Include related entities in the response. Use a
 *   comma-separated list to specify multiple entities.
 * @param id - Return only the IDs specified. Use a comma-separated list to get
 *   multiple entities.
 * @param after - Return entities after the specified Paddle ID when working with
 *   paginated endpoints. Used in the `meta.pagination.next` URL in responses for
 *   list operations.
 * @param billedAt - Return entities billed at a specific time. Pass an RFC 3339
 *   datetime string, or use `[LT]` (less than), `[LTE]` (less than or equal to),
 *   `[GT]` (greater than), or `[GTE]` (greater than or equal to) operators. For
 *   example, `billed_at=2023-04-18T17:03:26` or
 *   `billed_at[LT]=2023-04-18T17:03:26`.
 * @param collectionMode - Return entities that match the specified collection
 *   mode.
 * @param createdAt - Return entities created at a specific time. Pass an RFC
 *   3339 datetime string, or use `[LT]` (less than), `[LTE]` (less than or equal
 *   to), `[GT]` (greater than), or `[GTE]` (greater than or equal to) operators.
 *   For example, `created_at=2023-04-18T17:03:26` or
 *   `created_at[LT]=2023-04-18T17:03:26`.
 * @param customerId - Return entities related to the specified customer. Use a
 *   comma-separated list to specify multiple customer IDs.
 * @param invoiceNumber - Return entities that match the invoice number. Use a
 *   comma-separated list to specify multiple invoice numbers.
 * @param origin - Return entities related to the specified origin. Use a
 *   comma-separated list to specify multiple origins.
 * @param orderBy - Order returned entities by the specified field and direction
 *   (`[ASC]` or `[DESC]`). For example, `?order_by=id[ASC]`. Valid fields for
 *   ordering: `billed_at`, `created_at`, `id`, and `updated_at`.
 * @param status - Return entities that match the specified status. Use a
 *   comma-separated list to specify multiple status values.
 * @param subscriptionId - Return entities related to the specified subscription.
 *   Use a comma-separated list to specify multiple subscription IDs. Pass `null`
 *   to return entities that aren't related to any subscription.
 * @param perPage - Set how many entities are returned per page. Paddle returns
 *   the maximum number of results if a number greater than the maximum is
 *   requested. Check `meta.pagination.per_page` in the response to see how many
 *   were returned. Default: `30`; Maximum: `30`.
 * @param updatedAt - Return entities updated at a specific time. Pass an RFC
 *   3339 datetime string, or use `[LT]` (less than), `[LTE]` (less than or equal
 *   to), `[GT]` (greater than), or `[GTE]` (greater than or equal to) operators.
 *   For example, `updated_at=2023-04-18T17:03:26` or
 *   `updated_at[LT]=2023-04-18T17:03:26`.
 * @param skipCount - Set to `true` to skip the count query on list operations.
 *   When set, `meta.pagination.estimated_total` returns `-1` instead of an exact
 *   count.
 */
export async function listTransactions(
  config: ClientConfig,
  {
    include,
    id,
    after,
    billedAt,
    collectionMode,
    createdAt,
    customerId,
    invoiceNumber,
    origin,
    orderBy,
    status,
    subscriptionId,
    perPage,
    updatedAt,
    skipCount,
  }: ListTransactionsParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  data: TransactionIncludes[];
  /**
   * Information about this response.
   */
  meta: PaginatedMeta;
}> {
  if (perPage != null) {
    validateRange("per_page", perPage, { max: 30 });
  }

  const _resp = await sdkRequest<{
    data: TransactionIncludes[];
    /**
     * Information about this response.
     */
    meta: PaginatedMeta;
  }>({
    method: "GET",
    path: `/transactions`,
    operationId: "listTransactions",
    responseDecoder: "json",
    query: {
      include: queryValue(include, "form", false),
      id: queryValue(id, "form", false),
      after: queryValue(after, "form", false),
      billed_at: queryValue(billedAt, "form", false),
      collection_mode: queryValue(collectionMode, "form", false),
      created_at: queryValue(createdAt, "form", false),
      customer_id: queryValue(customerId, "form", false),
      invoice_number: queryValue(invoiceNumber, "form", false),
      origin: queryValue(origin, "form", false),
      order_by: queryValue(orderBy, "form", false),
      status: queryValue(status, "form", false),
      subscription_id: queryValue(subscriptionId, "form", false),
      per_page: queryValue(perPage, "form", false),
      updated_at: queryValue(updatedAt, "form", false),
    },
    headers: serializeHeaders({ "Skip-Count": skipCount }),
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export type CreateTransactionParams = TransactionCreate & {
  include?: TransactionIncludeQuery[];
};

/**
 * Create a transaction
 *
 * Creates a new transaction. Transactions are typically created with the status of `draft` or `ready` initially: * Draft transactions have `items` against them, but don't have all of the required fields for billing. Paddle creates draft transactions automatically when a checkout is opened. * Paddle automatically marks transactions as `ready` when all of the required fields are present for billing. This includes `customer_id` and `address_id` for automatically-collected transactions, and `billing_details` for manually-collected transactions. The `collection_mode` against a transaction determines how Paddle tries to collect for payment: * Manually-collected transactions are for sales-assisted billing. Paddle sends an invoice to your customer when a transaction is `billed`. Payment is often by wire transfer. * Automatically-collected transactions are for self-serve checkouts. You may pass the transaction to a checkout or use the returned `checkout.url` to collect for payment. When a manually-collected transaction is marked as `billed` or an automatically-collected transaction is `completed`, Paddle automatically creates a related subscription for the items on the transaction. If successful, your response includes a copy of the new transaction entity. Use the `include` parameter to include related entities in the response.
 *
 * @param items - List of items to charge for. You can charge for items that
 *   you've added to your catalog by passing the Paddle ID of an existing price
 *   entity, or you can charge for non-catalog items by passing a price object.
 *   Non-catalog items can be for existing products, or you can pass a product
 *   object as part of your price to charge for a non-catalog product.
 * @param include - Include related entities in the response. Use a
 *   comma-separated list to specify multiple entities.
 * @param id - Optional API value serialized in the `id` wire field.
 * @param status - Status of this transaction. You may set a transaction to
 *   `billed` when creating, or omit to let Paddle set the status. Transactions are
 *   created as `ready` if they have an `address_id`, `customer_id`, and `items`,
 *   otherwise they are created as `draft`. Marking as `billed` when creating is
 *   typically used when working with manually-collected transactions as part of an
 *   invoicing workflow. Billed transactions cannot be updated, only canceled.
 * @param customerId - Paddle ID of the customer that this transaction is for,
 *   prefixed with `ctm_`. If omitted, transaction status is `draft`.
 * @param addressId - Paddle ID of the address that this transaction is for,
 *   prefixed with `add_`. Requires `customer_id`. If omitted, transaction status
 *   is `draft`.
 * @param businessId - Paddle ID of the business that this transaction is for,
 *   prefixed with `biz_`. Requires `customer_id`.
 * @param customData - Your own structured key-value data.
 * @param currencyCode - Supported three-letter ISO 4217 currency code. Must be
 *   `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.
 * @param origin - Optional API value serialized in the `origin` wire field.
 * @param subscriptionId - Paddle ID of the subscription that this transaction is
 *   for, prefixed with `sub_`.
 * @param invoiceId - Paddle ID of the invoice that this transaction is related
 *   to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API,
 *   which is now deprecated. This field is scheduled to be removed in the next
 *   version of the Paddle API.
 * @param invoiceNumber - Invoice number for this transaction. Automatically
 *   generated by Paddle when you mark a transaction as `billed` where
 *   `collection_mode` is `manual`.
 * @param collectionMode - How payment is collected for this transaction.
 *   `automatic` for checkout, `manual` for invoices. If omitted, defaults to
 *   `automatic`.
 * @param discountId - Paddle ID of the discount to apply to this transaction,
 *   prefixed with `dsc_`.
 * @param discount - Apply a non-catalog discount to a transaction. Send one of
 *   `discount_id` or `discount`.
 * @param billingDetails - Details for invoicing. Required if `collection_mode`
 *   is `manual`.
 * @param billingPeriod - Time period that this transaction is for. Set
 *   automatically by Paddle for subscription renewals to describe the period that
 *   charges are for.
 * @param details - Optional API value serialized in the `details` wire field.
 * @param payments - List of payment attempts for this transaction, including
 *   successful payments. Sorted by `created_at` in descending order, so most
 *   recent attempts are returned first.
 * @param checkout - Paddle Checkout details for this transaction. You may pass a
 *   URL when creating or updating an automatically-collected transaction, or when
 *   creating or updating a manually-collected transaction where
 *   `billing_details.enable_checkout` is `true`.
 * @param createdAt - Optional API value serialized in the `created_at` wire
 *   field.
 * @param updatedAt - Optional API value serialized in the `updated_at` wire
 *   field.
 * @param billedAt - RFC 3339 datetime string of when this transaction was marked
 *   as `billed`. `null` for transactions that aren't `billed` or `completed`. Set
 *   automatically by Paddle.
 */
export async function createTransaction(
  config: ClientConfig,
  {
    items,
    include,
    id,
    status,
    customerId,
    addressId,
    businessId,
    customData,
    currencyCode,
    origin,
    subscriptionId,
    invoiceId,
    invoiceNumber,
    collectionMode,
    discountId,
    discount,
    billingDetails,
    billingPeriod,
    details,
    payments,
    checkout,
    createdAt,
    updatedAt,
    billedAt,
  }: CreateTransactionParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  /**
   * Represents a transaction entity with included entities.
   */
  data: TransactionIncludes;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  validateItems("items", items, { min: 1, max: 100 });

  if (invoiceId != null) {
    validatePattern("invoice_id", invoiceId, "^inv_[a-z\\d]{26}$");
  }

  const _resp = await sdkRequest<{
    /**
     * Represents a transaction entity with included entities.
     */
    data: TransactionIncludes;
    /**
     * Information about this response.
     */
    meta: Meta;
  }>({
    method: "POST",
    path: `/transactions`,
    operationId: "createTransaction",
    responseDecoder: "json",
    query: {
      include: queryValue(include, "form", false),
    },
    body: {
      items,
      id,
      status,
      customer_id: customerId,
      address_id: addressId,
      business_id: businessId,
      custom_data: customData,
      currency_code: currencyCode,
      origin,
      subscription_id: subscriptionId,
      invoice_id: invoiceId,
      invoice_number: invoiceNumber,
      collection_mode: collectionMode,
      discount_id: discountId,
      discount: toWire(discount, "DiscountCustom"),
      billing_details: toWire(billingDetails, "BillingDetailsCreate"),
      billing_period: toWire(billingPeriod, "TimePeriod"),
      details: toWire(details, "TransactionDetails"),
      payments: toWire(payments, "TransactionPaymentAttempt"),
      checkout,
      created_at: createdAt,
      updated_at: updatedAt,
      billed_at: billedAt,
    },
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export interface GetTransactionParams {
  transactionId: string;
  include?: TransactionIncludeQuery[];
}

/**
 * Get a transaction
 *
 * Returns a transaction using its ID. Use the `include` parameter to include related entities in the response.
 *
 * @param transactionId - Paddle ID of the transaction entity to work with.
 * @param include - Include related entities in the response. Use a
 *   comma-separated list to specify multiple entities.
 */
export async function getTransaction(
  config: ClientConfig,
  { transactionId, include }: GetTransactionParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  /**
   * Represents a transaction entity with included entities.
   */
  data: TransactionIncludes;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  const _resp = await sdkRequest<{
    /**
     * Represents a transaction entity with included entities.
     */
    data: TransactionIncludes;
    /**
     * Information about this response.
     */
    meta: Meta;
  }>({
    method: "GET",
    path: `/transactions/${encodePathSegment(transactionId)}`,
    operationId: "getTransaction",
    responseDecoder: "json",
    query: {
      include: queryValue(include, "form", false),
    },
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export type UpdateTransactionParams = UpdateTransaction & {
  transactionId: string;
  include?: TransactionIncludeQuery[];
};

/**
 * Update a transaction
 *
 * Updates a transaction using its ID. You can update transactions that are `draft` or `ready`. `billed` and `completed` transactions are considered records for tax and legal purposes, so they can't be changed. You can either: * Create [an adjustment](https://developer.paddle.com/api-reference/adjustments/overview) to record a refund or credit for a transaction. * Cancel a `billed` transaction by sending a PATCH request to set `status` to `canceled`. The transaction `status` may only be set to `billed` or `canceled`. Other statuses are set automatically by Paddle. Set a manually-collected transaction to `billed` to mark it as finalized. This is essentially issuing an invoice. At this point, it becomes a legal record so you can't make changes to it. Paddle automatically assigns an invoice number, creates [a related subscription](https://developer.paddle.com/api-reference/subscriptions/overview), and sends it to your customer. When making changes to items on a transaction, send the complete list of items that you'd like to be on a transaction — including existing items. For each item, send an object containing `price_id` and `quantity`. Paddle responds with the full `price` object for each item. See: [Work with lists](https://developer.paddle.com/api-reference/about/lists) If successful, your response includes a copy of the updated transaction entity.
 *
 * @param transactionId - Paddle ID of the transaction entity to work with.
 * @param include - Include related entities in the response. Use a
 *   comma-separated list to specify multiple entities.
 * @param id - Optional API value serialized in the `id` wire field.
 * @param status - Status of this transaction. You may set a transaction to
 *   `billed` or `canceled`. Billed transactions cannot be changed. For
 *   manually-collected transactions, marking as `billed` is essentially issuing an
 *   invoice.
 * @param customerId - Paddle ID of the customer that this transaction is for,
 *   prefixed with `ctm_`.
 * @param addressId - Paddle ID of the address that this transaction is for,
 *   prefixed with `add_`.
 * @param businessId - Paddle ID of the business that this transaction is for,
 *   prefixed with `biz_`.
 * @param customData - Your own structured key-value data.
 * @param currencyCode - Supported three-letter ISO 4217 currency code. Must be
 *   `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.
 * @param origin - Optional API value serialized in the `origin` wire field.
 * @param subscriptionId - Paddle ID of the subscription that this transaction is
 *   for, prefixed with `sub_`.
 * @param invoiceId - Paddle ID of the invoice that this transaction is related
 *   to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API,
 *   which is now deprecated. This field is scheduled to be removed in the next
 *   version of the Paddle API.
 * @param invoiceNumber - Invoice number for this transaction. Automatically
 *   generated by Paddle when you mark a transaction as `billed` where
 *   `collection_mode` is `manual`.
 * @param collectionMode - How payment is collected for this transaction.
 *   `automatic` for checkout, `manual` for invoices.
 * @param discountId - Paddle ID of the discount to apply to this transaction,
 *   prefixed with `dsc_`.
 * @param discount - Apply a non-catalog discount to a transaction. Send one of
 *   `discount_id` or `discount`.
 * @param billingDetails - Details for invoicing. Required if `collection_mode`
 *   is `manual`.
 * @param billingPeriod - Time period that this transaction is for. Set
 *   automatically by Paddle for subscription renewals to describe the period that
 *   charges are for.
 * @param items - List of items on this transaction. When making a request, each
 *   object must contain either a `price_id` or a `price` object, and a `quantity`.
 *   Include a `price_id` to charge for an existing catalog item, or a `price`
 *   object to charge for a non-catalog item.
 * @param details - Optional API value serialized in the `details` wire field.
 * @param payments - List of payment attempts for this transaction, including
 *   successful payments. Sorted by `created_at` in descending order, so most
 *   recent attempts are returned first.
 * @param checkout - Paddle Checkout details for this transaction. You may pass a
 *   URL when creating or updating an automatically-collected transaction, or when
 *   creating or updating a manually-collected transaction where
 *   `billing_details.enable_checkout` is `true`.
 * @param createdAt - Optional API value serialized in the `created_at` wire
 *   field.
 * @param updatedAt - Optional API value serialized in the `updated_at` wire
 *   field.
 * @param billedAt - RFC 3339 datetime string of when this transaction was marked
 *   as `billed`. `null` for transactions that aren't `billed` or `completed`. Set
 *   automatically by Paddle.
 */
export async function updateTransaction(
  config: ClientConfig,
  {
    transactionId,
    include,
    id,
    status,
    customerId,
    addressId,
    businessId,
    customData,
    currencyCode,
    origin,
    subscriptionId,
    invoiceId,
    invoiceNumber,
    collectionMode,
    discountId,
    discount,
    billingDetails,
    billingPeriod,
    items,
    details,
    payments,
    checkout,
    createdAt,
    updatedAt,
    billedAt,
  }: UpdateTransactionParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  /**
   * Represents a transaction entity with included entities.
   */
  data: TransactionIncludes;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  if (invoiceId != null) {
    validatePattern("invoice_id", invoiceId, "^inv_[a-z\\d]{26}$");
  }

  if (items != null) {
    validateItems("items", items, { min: 1, max: 100 });
  }

  const _resp = await sdkRequest<{
    /**
     * Represents a transaction entity with included entities.
     */
    data: TransactionIncludes;
    /**
     * Information about this response.
     */
    meta: Meta;
  }>({
    method: "PATCH",
    path: `/transactions/${encodePathSegment(transactionId)}`,
    operationId: "updateTransaction",
    responseDecoder: "json",
    query: {
      include: queryValue(include, "form", false),
    },
    body: {
      id,
      status,
      customer_id: customerId,
      address_id: addressId,
      business_id: businessId,
      custom_data: customData,
      currency_code: currencyCode,
      origin,
      subscription_id: subscriptionId,
      invoice_id: invoiceId,
      invoice_number: invoiceNumber,
      collection_mode: collectionMode,
      discount_id: discountId,
      discount: toWire(discount, "DiscountCustom"),
      billing_details: toWire(billingDetails, "BillingDetailsUpdate"),
      billing_period: toWire(billingPeriod, "TimePeriod"),
      items,
      details: toWire(details, "TransactionDetails"),
      payments: toWire(payments, "TransactionPaymentAttempt"),
      checkout,
      created_at: createdAt,
      updated_at: updatedAt,
      billed_at: billedAt,
    },
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export * from "./preview";
export * from "./revise";
export * from "./invoice";
import { TransactionsPreviewNamespace } from "./preview";
import { TransactionsReviseNamespace } from "./revise";
import { TransactionsInvoiceNamespace } from "./invoice";

export class TransactionsNamespace {
  readonly preview: TransactionsPreviewNamespace;
  readonly revise: TransactionsReviseNamespace;
  readonly invoice: TransactionsInvoiceNamespace;

  constructor(private readonly _config: ClientConfig) {
    this.preview = new TransactionsPreviewNamespace(this._config);
    this.revise = new TransactionsReviseNamespace(this._config);
    this.invoice = new TransactionsInvoiceNamespace(this._config);
  }

  /**
   * List transactions
   *
   * Returns a paginated list of transactions. Use the query parameters to page through results. Use the `include` parameter to include related entities in the response.
   */
  list(
    params: ListTransactionsParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof listTransactions> {
    return listTransactions(this._config, params, requestOptions);
  }
  /**
   * Create a transaction
   *
   * Creates a new transaction. Transactions are typically created with the status of `draft` or `ready` initially: * Draft transactions have `items` against them, but don't have all of the required fields for billing. Paddle creates draft transactions automatically when a checkout is opened. * Paddle automatically marks transactions as `ready` when all of the required fields are present for billing. This includes `customer_id` and `address_id` for automatically-collected transactions, and `billing_details` for manually-collected transactions. The `collection_mode` against a transaction determines how Paddle tries to collect for payment: * Manually-collected transactions are for sales-assisted billing. Paddle sends an invoice to your customer when a transaction is `billed`. Payment is often by wire transfer. * Automatically-collected transactions are for self-serve checkouts. You may pass the transaction to a checkout or use the returned `checkout.url` to collect for payment. When a manually-collected transaction is marked as `billed` or an automatically-collected transaction is `completed`, Paddle automatically creates a related subscription for the items on the transaction. If successful, your response includes a copy of the new transaction entity. Use the `include` parameter to include related entities in the response.
   */
  create(
    params: CreateTransactionParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof createTransaction> {
    return createTransaction(this._config, params, requestOptions);
  }
  /**
   * Get a transaction
   *
   * Returns a transaction using its ID. Use the `include` parameter to include related entities in the response.
   */
  get(
    params: GetTransactionParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof getTransaction> {
    return getTransaction(this._config, params, requestOptions);
  }
  /**
   * Update a transaction
   *
   * Updates a transaction using its ID. You can update transactions that are `draft` or `ready`. `billed` and `completed` transactions are considered records for tax and legal purposes, so they can't be changed. You can either: * Create [an adjustment](https://developer.paddle.com/api-reference/adjustments/overview) to record a refund or credit for a transaction. * Cancel a `billed` transaction by sending a PATCH request to set `status` to `canceled`. The transaction `status` may only be set to `billed` or `canceled`. Other statuses are set automatically by Paddle. Set a manually-collected transaction to `billed` to mark it as finalized. This is essentially issuing an invoice. At this point, it becomes a legal record so you can't make changes to it. Paddle automatically assigns an invoice number, creates [a related subscription](https://developer.paddle.com/api-reference/subscriptions/overview), and sends it to your customer. When making changes to items on a transaction, send the complete list of items that you'd like to be on a transaction — including existing items. For each item, send an object containing `price_id` and `quantity`. Paddle responds with the full `price` object for each item. See: [Work with lists](https://developer.paddle.com/api-reference/about/lists) If successful, your response includes a copy of the updated transaction entity.
   */
  update(
    params: UpdateTransactionParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof updateTransaction> {
    return updateTransaction(this._config, params, requestOptions);
  }
}

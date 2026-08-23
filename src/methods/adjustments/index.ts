import {
  AdjustmentActionQuery,
  AdjustmentCreate,
  AdjustmentStatusQuery,
} from "../../types/adjustments";
import { Adjustment } from "../../types/shared-adjustment";
import { Meta, PaginatedMeta } from "../../types/shared";
import type { ClientConfig } from "../../client";
import { queryValue, sdkRequest, serializeHeaders } from "../../client";
import { validateItems, validatePattern, validateRange } from "../../validation";

export interface ListAdjustmentsParams {
  id?: string[];
  after?: string;
  action?: AdjustmentActionQuery[];
  customerId?: string[];
  orderBy?: string;
  perPage?: number;
  status?: AdjustmentStatusQuery[];
  subscriptionId?: string[];
  transactionId?: string[];
  skipCount?: string;
}

/**
 * List adjustments
 *
 * Returns a paginated list of adjustments. Use the query parameters to page through results.
 *
 * @param id - Return only the IDs specified. Use a comma-separated list to get
 *   multiple entities.
 * @param after - Return entities after the specified Paddle ID when working with
 *   paginated endpoints. Used in the `meta.pagination.next` URL in responses for
 *   list operations.
 * @param action - Return entities for the specified action. Use a
 *   comma-separated list to specify multiple action values.
 * @param customerId - Return entities related to the specified customer. Use a
 *   comma-separated list to specify multiple customer IDs.
 * @param orderBy - Order returned entities by the specified field and direction
 *   (`[ASC]` or `[DESC]`). For example, `?order_by=id[ASC]`. Valid fields for
 *   ordering: `id`.
 * @param perPage - Set how many entities are returned per page. Paddle returns
 *   the maximum number of results if a number greater than the maximum is
 *   requested. Check `meta.pagination.per_page` in the response to see how many
 *   were returned. Default: `10`; Maximum: `50`.
 * @param status - Return entities that match the specified status. Use a
 *   comma-separated list to specify multiple status values.
 * @param subscriptionId - Return entities related to the specified subscription.
 *   Use a comma-separated list to specify multiple subscription IDs.
 * @param transactionId - Return entities related to the specified transaction.
 *   Use a comma-separated list to specify multiple transaction IDs.
 * @param skipCount - Set to `true` to skip the count query on list operations.
 *   When set, `meta.pagination.estimated_total` returns `-1` instead of an exact
 *   count.
 */
export async function listAdjustments(
  config: ClientConfig,
  {
    id,
    after,
    action,
    customerId,
    orderBy,
    perPage,
    status,
    subscriptionId,
    transactionId,
    skipCount,
  }: ListAdjustmentsParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  data: Adjustment[];
  /**
   * Information about this response.
   */
  meta: PaginatedMeta;
}> {
  if (perPage != null) {
    validateRange("per_page", perPage, { max: 50 });
  }

  const _resp = await sdkRequest<{
    data: Adjustment[];
    /**
     * Information about this response.
     */
    meta: PaginatedMeta;
  }>({
    method: "GET",
    path: `/adjustments`,
    operationId: "listAdjustments",
    responseDecoder: "json",
    query: {
      id: queryValue(id, "form", false),
      after: queryValue(after, "form", false),
      action: queryValue(action, "form", false),
      customer_id: queryValue(customerId, "form", false),
      order_by: queryValue(orderBy, "form", false),
      per_page: queryValue(perPage, "form", false),
      status: queryValue(status, "form", false),
      subscription_id: queryValue(subscriptionId, "form", false),
      transaction_id: queryValue(transactionId, "form", false),
    },
    headers: serializeHeaders({ "Skip-Count": skipCount }),
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export type CreateAdjustmentParams = AdjustmentCreate;

/**
 * Create an adjustment
 *
 * Creates an adjustment for one or more transaction items. You can create adjustments to refund or credit all or part of a transaction and its items: * Refunds return an amount to a customer's original payment method. You can create refund adjustments for transactions that are `completed`. * Credits reduce the amount that a customer has to pay for a transaction. You can create credit adjustments for manually-collected transactions that are `billed` or `past_due`. You can create adjustments to refund transactions that are `completed`, or to reduce the amount to due on manually-collected transactions that are `billed` or `past_due`. Most refunds for live accounts are created with the status of `pending_approval` until reviewed by Paddle, but [some are automatically approved](https://developer.paddle.com/build/transactions/create-transaction-adjustments#background-refunds). For sandbox accounts, Paddle automatically approves refunds every ten minutes. Adjustments can apply to some or all items on a transaction. You'll need the Paddle ID of the transaction to create a refund or credit for, along with the Paddle ID of any transaction items (`details.line_items[].id`). If successful, your response includes a copy of the new adjustment entity.
 *
 * @param action - How this adjustment impacts the related transaction.
 * @param transactionId - Paddle ID of the transaction that this adjustment is
 *   for, prefixed with `txn_`. Automatically-collected transactions must be
 *   `completed`; manually-collected transactions must have a status of `billed` or
 *   `past_due` You can't create an adjustment for a transaction that has a refund
 *   that's pending approval.
 * @param reason - Why this adjustment was created. Appears in the Paddle
 *   dashboard. Retained for recordkeeping purposes.
 * @param type_ - Optional API value serialized in the `type` wire field.
 * @param taxMode - Optional API value serialized in the `tax_mode` wire field.
 * @param items - List of transaction items to adjust. Required if `type` is not
 *   populated or set to `partial`.
 */
export async function createAdjustment(
  config: ClientConfig,
  { action, transactionId, reason, type: type_, taxMode, items }: CreateAdjustmentParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  /**
   * Represents an adjustment entity.
   */
  data: Adjustment;
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  validatePattern("reason", reason, ".*\\S.*");

  if (items != null) {
    validateItems("items", items, { min: 1, max: 100 });
  }

  const _resp = await sdkRequest<{
    /**
     * Represents an adjustment entity.
     */
    data: Adjustment;
    /**
     * Information about this response.
     */
    meta: Meta;
  }>({
    method: "POST",
    path: `/adjustments`,
    operationId: "createAdjustment",
    responseDecoder: "json",
    body: {
      action,
      transaction_id: transactionId,
      reason,
      ["type"]: type_,
      tax_mode: taxMode,
      items,
    },
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export * from "./creditNote";
import { AdjustmentsCreditNoteNamespace } from "./creditNote";

export class AdjustmentsNamespace {
  readonly creditNote: AdjustmentsCreditNoteNamespace;

  constructor(private readonly _config: ClientConfig) {
    this.creditNote = new AdjustmentsCreditNoteNamespace(this._config);
  }

  /**
   * List adjustments
   *
   * Returns a paginated list of adjustments. Use the query parameters to page through results.
   */
  list(
    params: ListAdjustmentsParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof listAdjustments> {
    return listAdjustments(this._config, params, requestOptions);
  }
  /**
   * Create an adjustment
   *
   * Creates an adjustment for one or more transaction items. You can create adjustments to refund or credit all or part of a transaction and its items: * Refunds return an amount to a customer's original payment method. You can create refund adjustments for transactions that are `completed`. * Credits reduce the amount that a customer has to pay for a transaction. You can create credit adjustments for manually-collected transactions that are `billed` or `past_due`. You can create adjustments to refund transactions that are `completed`, or to reduce the amount to due on manually-collected transactions that are `billed` or `past_due`. Most refunds for live accounts are created with the status of `pending_approval` until reviewed by Paddle, but [some are automatically approved](https://developer.paddle.com/build/transactions/create-transaction-adjustments#background-refunds). For sandbox accounts, Paddle automatically approves refunds every ten minutes. Adjustments can apply to some or all items on a transaction. You'll need the Paddle ID of the transaction to create a refund or credit for, along with the Paddle ID of any transaction items (`details.line_items[].id`). If successful, your response includes a copy of the new adjustment entity.
   */
  create(
    params: CreateAdjustmentParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof createAdjustment> {
    return createAdjustment(this._config, params, requestOptions);
  }
}

import type { AdjustmentAction, AdjustmentItemType, AdjustmentType } from "./shared-adjustment";

import type { TransactionId, TransactionItemId } from "./shared-transaction.part001";

export type AdjustmentActionQuery =
  | "credit"
  | "refund"
  | "chargeback"
  | "chargeback_reverse"
  | "chargeback_warning"
  | "chargeback_warning_reverse"
  | "credit_reverse"
  | (string & {});

/**
 * Represents an adjustment entity when creating adjustments.
 */
export interface AdjustmentCreate {
  /**
   * How this adjustment impacts the related transaction.
   */
  action: AdjustmentAction;
  /**
   * Optional API value serialized in the `type` wire field.
   */
  type?: AdjustmentType;
  /**
   * Optional API value serialized in the `tax_mode` wire field.
   */
  taxMode?: AdjustmentTaxMode;
  /**
   * Paddle ID of the transaction that this adjustment is for, prefixed with `txn_`.
   *
   * Automatically-collected transactions must be `completed`; manually-collected transactions must have a status of `billed` or `past_due`
   *
   * You can't create an adjustment for a transaction that has a refund that's pending approval.
   */
  transactionId: TransactionId;
  /**
   * Why this adjustment was created. Appears in the Paddle dashboard. Retained for recordkeeping purposes.
   */
  reason: string;
  /**
   * List of transaction items to adjust. Required if `type` is not populated or set to `partial`.
   */
  items?: AdjustmentItemCreate[] | null;
}

/**
 * Typed representation of the `AdjustmentCreditNotePdf` API schema.
 */
export interface AdjustmentCreditNotePdf {
  /**
   * URL of the requested resource.
   */
  url: string;
}

/**
 * Typed representation of the `AdjustmentItemCreate` API schema.
 */
export interface AdjustmentItemCreate {
  /**
   * Paddle ID for the transaction item that this adjustment item relates to, prefixed with `txnitm_`.
   */
  itemId: TransactionItemId;
  /**
   * Type of adjustment for this transaction item. `tax` adjustments are automatically created by Paddle.
   * Include `amount` when creating a `partial` adjustment.
   */
  type: AdjustmentItemType;
  /**
   * Amount adjusted for this transaction item. Required when item `type` is `partial`.
   */
  amount?: string | null;
}

export type AdjustmentStatusQuery =
  | "pending_approval"
  | "approved"
  | "rejected"
  | "reversed"
  | (string & {});

export type AdjustmentTaxMode = "external" | "internal" | (string & {});

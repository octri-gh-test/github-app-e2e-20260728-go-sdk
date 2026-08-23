import type {
  AdjustmentItemTotals,
  AdjustmentItemType,
  AdjustmentTotals,
} from "./shared-adjustment";

import type {
  TransactionId,
  TransactionItemId,
  TransactionItemProration,
} from "./shared-transaction.part001";

/**
 * Typed representation of the `AdjustmentItem` API schema.
 */
export interface AdjustmentItem {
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
  amount: string | null;
  /**
   * How proration was calculated for this adjustment item.
   */
  proration: TransactionItemProration | null;
  /**
   * Required API value serialized in the `totals` wire field.
   */
  totals: AdjustmentItemTotals;
}

/**
 * Represents an adjustment entity when previewing adjustments.
 */
export interface AdjustmentPreview {
  /**
   * Paddle ID for this transaction entity that this adjustment relates to, prefixed with `txn_`.
   */
  transactionId: TransactionId;
  /**
   * List of transaction items that this adjustment is for.
   */
  items: AdjustmentItem[];
  /**
   * Calculated totals for this adjustment.
   */
  totals: AdjustmentTotals;
}

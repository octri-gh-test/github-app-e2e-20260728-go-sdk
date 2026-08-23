import type { PaddleId } from "./reports";

import type { ReportFilterDiscounts, ReportFilterDiscountsCreate } from "./reports-report-filter";

import type { ReportStatus } from "./reports-report-status";

import type { ReportTypeDiscounts } from "./reports-report-type";

import type { CreatedAt, Timestamp, UpdatedAt } from "./shared";

/**
 * Entity when working with a discounts report.
 */
export interface ReportDiscountsCreateModel {
  /**
   * Type of report to create.
   */
  type: ReportTypeDiscounts;
  /**
   * Filter criteria for this report. If omitted, reports are filtered to include data updated in the last 30 days. This means `updated_at` is greater than or equal to (`gte`) the date 30 days ago from the time the report was generated.
   */
  filters?: ReportFilterDiscountsCreate[];
}

/**
 * Entity when working with a discounts report.
 */
export interface ReportDiscountsModel {
  /**
   * Unique Paddle ID for this report, prefixed with `rep_`
   */
  id: PaddleId;
  /**
   * Required API value serialized in the `status` wire field.
   */
  status: ReportStatus;
  /**
   * Number of records in this report. `null` if the report is `pending`.
   */
  rows: number | null;
  /**
   * RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.
   */
  expiresAt: Timestamp | null;
  /**
   * RFC 3339 datetime string of when this report was last updated.
   */
  updatedAt: UpdatedAt;
  /**
   * RFC 3339 datetime string of when this report was created.
   */
  createdAt: CreatedAt;
  /**
   * Type of report to create.
   */
  type: ReportTypeDiscounts;
  /**
   * Filter criteria for this report. If omitted, reports are filtered to include data updated in the last 30 days. This means `updated_at` is greater than or equal to (`gte`) the date 30 days ago from the time the report was generated.
   */
  filters: ReportFilterDiscounts[];
}

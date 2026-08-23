import type { PaddleId } from "./reports";

import type {
  ReportFilterProductsPrices,
  ReportFilterProductsPricesCreate,
} from "./reports-report-filter";

import type { ReportStatus } from "./reports-report-status";

import type { ReportTypeProductsPrices } from "./reports-report-type";

import type { CreatedAt, Timestamp, UpdatedAt } from "./shared";

/**
 * Entity when working with a products and prices report.
 */
export interface ReportProductsPricesCreateModel {
  /**
   * Type of report to create.
   */
  type: ReportTypeProductsPrices;
  /**
   * Filter criteria for this report. If omitted, reports are filtered to include data updated in the last 30 days. This means `product_updated_at` and `price_updated_at` are greater than or equal to (`gte`) the date 30 days ago from the time the report was generated.
   */
  filters?: ReportFilterProductsPricesCreate[];
}

/**
 * Entity when working with a products and prices report.
 */
export interface ReportProductsPricesModel {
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
  type: ReportTypeProductsPrices;
  /**
   * Filter criteria for this report. If omitted, reports are filtered to include data updated in the last 30 days. This means `product_updated_at` and `price_updated_at` are greater than or equal to (`gte`) the date 30 days ago from the time the report was generated.
   */
  filters: ReportFilterProductsPrices[];
}

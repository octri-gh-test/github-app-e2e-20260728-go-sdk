import type { Meta } from "./shared";

/**
 * Typed representation of the `GetReportCsvData` API schema.
 */
export interface GetReportCsvData {
  /**
   * URL of the requested resource.
   */
  url: string;
}

/**
 * Typed representation of the `GetReportCsvResponse` API schema.
 */
export interface GetReportCsvResponse {
  /**
   * Information about this response.
   */
  meta: Meta;
  /**
   * Required object value serialized in the `data` wire field.
   */
  data: GetReportCsvData;
}

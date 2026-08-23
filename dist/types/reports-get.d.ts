import type { Meta } from "./shared";
/**
 * Report CSV
 */
export interface GetReportCsvData {
    /**
     * URL of the requested resource.
     */
    url: string;
}
export interface GetReportCsvResponse {
    /**
     * Information about this response.
     */
    meta: Meta;
    /**
     * Report CSV
     */
    data: GetReportCsvData;
}

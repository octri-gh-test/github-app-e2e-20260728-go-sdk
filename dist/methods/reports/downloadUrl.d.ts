import { GetReportCsvResponse } from "../../types/reports-get";
export interface GetReportCsvParams {
    reportId: string;
}
/**
 * Get a CSV file for a report
 *
 * Returns a link to a CSV file for a report. Only returned for reports that are
 * `ready`. This means Paddle has completed processing the report and it's ready to
 * download. The link returned is not a permanent link. It expires after 3 minutes.
 *
 * @param reportId - Paddle ID of the report entity.
 */
export declare function getReportCsv({ reportId }: GetReportCsvParams): Promise<GetReportCsvResponse>;

import { GetReportCsvResponse } from "../../types/reports-get";
import { sdkRequest, fromWire } from "../../client";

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
export async function getReportCsv({ reportId }: GetReportCsvParams): Promise<GetReportCsvResponse> {
  const _resp = await sdkRequest<GetReportCsvResponse>({
    method: "GET",
    path: `/reports/${encodeURIComponent(String(reportId))}/download-url`,
    operationId: "getReportCsv",
  });
  return fromWire(_resp.data, "GetReportCsvResponse") as GetReportCsvResponse;
}

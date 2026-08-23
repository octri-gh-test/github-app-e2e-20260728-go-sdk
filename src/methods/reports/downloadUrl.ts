import { GetReportCsvResponse } from "../../types/reports-get";
import type { ClientConfig } from "../../client";
import { encodePathSegment, fromWire, sdkRequest } from "../../client";

export interface GetReportCsvParams {
  reportId: string;
}

/**
 * Get a CSV file for a report
 *
 * Returns a link to a CSV file for a report. Only returned for reports that are `ready`. This means Paddle has completed processing the report and it's ready to download. The link returned is not a permanent link. It expires after 3 minutes.
 *
 * @param reportId - Paddle ID of the report entity.
 */
export async function getReportCsv(
  config: ClientConfig,
  { reportId }: GetReportCsvParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<GetReportCsvResponse> {
  const _resp = await sdkRequest<GetReportCsvResponse>({
    method: "GET",
    path: `/reports/${encodePathSegment(reportId)}/download-url`,
    operationId: "getReportCsv",
    responseDecoder: "json",
    config,
    signal: requestOptions?.signal,
  });
  return fromWire(_resp.data, "GetReportCsvResponse") as GetReportCsvResponse;
}

export class ReportsDownloadUrlNamespace {
  constructor(private readonly _config: ClientConfig) {}

  /**
   * Get a CSV file for a report
   *
   * Returns a link to a CSV file for a report. Only returned for reports that are `ready`. This means Paddle has completed processing the report and it's ready to download. The link returned is not a permanent link. It expires after 3 minutes.
   */
  getReportCsv(
    params: GetReportCsvParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof getReportCsv> {
    return getReportCsv(this._config, params, requestOptions);
  }
}

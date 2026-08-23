import { IpAddressResponse } from "../types/ips";
import { sdkRequest, fromWire } from "../client";

/**
 * Get Paddle IP addresses
 *
 * Returns Paddle IP addresses. You can add these IP addresses to your allowlist.
 * IP addresses returned are for the environment that you're making the request in.
 * For example, making the request to the production base URL returns all
 * production IP addresses.
 */
export async function getIpAddresses(): Promise<IpAddressResponse> {
  const _resp = await sdkRequest<IpAddressResponse>({
    method: "GET",
    path: `/ips`,
    operationId: "getIpAddresses",
  });
  return fromWire(_resp.data, "IpAddressResponse") as IpAddressResponse;
}

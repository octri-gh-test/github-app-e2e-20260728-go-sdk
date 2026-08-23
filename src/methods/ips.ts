import { IpAddressResponse } from "../types/ips";
import type { ClientConfig } from "../client";
import { fromWire, sdkRequest } from "../client";

/**
 * Get Paddle IP addresses
 *
 * Returns Paddle IP addresses. You can add these IP addresses to your allowlist. IP addresses returned are for the environment that you're making the request in. For example, making the request to the production base URL returns all production IP addresses.
 */
export async function getIpAddresses(
  config: ClientConfig,
  requestOptions?: { signal?: AbortSignal },
): Promise<IpAddressResponse> {
  const _resp = await sdkRequest<IpAddressResponse>({
    method: "GET",
    path: `/ips`,
    operationId: "getIpAddresses",
    responseDecoder: "json",
    config,
    signal: requestOptions?.signal,
  });
  return fromWire(_resp.data, "IpAddressResponse") as IpAddressResponse;
}

export class IpsNamespace {
  constructor(private readonly _config: ClientConfig) {}

  /**
   * Get Paddle IP addresses
   *
   * Returns Paddle IP addresses. You can add these IP addresses to your allowlist. IP addresses returned are for the environment that you're making the request in. For example, making the request to the production base URL returns all production IP addresses.
   */
  getAddresses(requestOptions?: { signal?: AbortSignal }): ReturnType<typeof getIpAddresses> {
    return getIpAddresses(this._config, requestOptions);
  }
}

import type { Meta } from "./shared";
export interface IpAddressResponse {
    /**
     * IPAddress
     */
    data: IpAddressResponseData;
    /**
     * Information about this response.
     */
    meta: Meta;
}
/**
 * IPAddress
 */
export interface IpAddressResponseData {
    /**
     * List of Paddle IPv4 CIDRs.
     */
    ipv4Cidrs: string[];
}

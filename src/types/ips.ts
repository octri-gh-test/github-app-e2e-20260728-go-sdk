import type { Meta } from "./shared";

/**
 * Typed representation of the `IpAddressResponse` API schema.
 */
export interface IpAddressResponse {
  /**
   * Required object value serialized in the `data` wire field.
   */
  data: IpAddressResponseData;
  /**
   * Information about this response.
   */
  meta: Meta;
}

/**
 * Typed representation of the `IpAddressResponseData` API schema.
 */
export interface IpAddressResponseData {
  /**
   * List of Paddle IPv4 CIDRs.
   */
  ipv4Cidrs: string[];
}

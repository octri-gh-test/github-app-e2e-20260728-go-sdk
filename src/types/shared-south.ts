import type { CardLast4 } from "./shared-card";

/**
 * Information about the Korean payment method used to pay.
 */
export interface SouthKoreaLocalCard {
  /**
   * Type of Korean payment method used to pay.
   */
  type?: SouthKoreaLocalCardType;
  /**
   * Last four digits of the card used to pay.
   */
  last4?: CardLast4;
}

export type SouthKoreaLocalCardType =
  | "bc"
  | "citi"
  | "hana"
  | "hyundai"
  | "jeju"
  | "jeonbuk"
  | "kakaobank"
  | "kbank"
  | "kdbbank"
  | "kookmin"
  | "kwangju"
  | "lotte"
  | "mg"
  | "nh"
  | "post"
  | "samsung"
  | "savingsbank"
  | "shinhan"
  | "shinhyup"
  | "suhyup"
  | "tossbank"
  | "unknown"
  | "woori"
  | (string & {});

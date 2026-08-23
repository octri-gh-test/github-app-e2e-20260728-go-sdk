/**
 * Information about the Korean payment method used to pay. `null` unless the type is `korea_local`.
 */
export interface KoreaLocalUnderlyingDetails {
  /**
   * Required API value serialized in the `type` wire field.
   */
  type: KoreaLocalUnderlyingPaymentMethodType;
}

export type KoreaLocalUnderlyingPaymentMethodType =
  | "bc"
  | "citi"
  | "hana"
  | "hyundai"
  | "jeju"
  | "jeonbuk"
  | "kakaobank"
  | "kakaopay"
  | "kbank"
  | "kdbbank"
  | "kookmin"
  | "kwangju"
  | "lotte"
  | "mg"
  | "naverpaycard"
  | "naverpaypoint"
  | "nh"
  | "payco"
  | "post"
  | "samsung"
  | "samsungpay"
  | "savingsbank"
  | "shinhan"
  | "shinhyup"
  | "suhyup"
  | "tossbank"
  | "unknown"
  | "woori"
  | (string & {});

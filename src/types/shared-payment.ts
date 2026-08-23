export type PaymentAttemptStatus =
  | "authorized"
  | "authorized_flagged"
  | "canceled"
  | "captured"
  | "error"
  | "action_required"
  | "pending_no_action_required"
  | "created"
  | "unknown"
  | "dropped"
  | (string & {});

export type PaymentMethodId = string;

export type PaymentMethodType =
  | "alipay"
  | "apple_pay"
  | "bancontact"
  | "blik"
  | "card"
  | "google_pay"
  | "ideal"
  | "kakao_pay"
  | "korea_local"
  | "naver_pay"
  | "payco"
  | "samsung_pay"
  | "south_korea_local_card"
  | "mb_way"
  | "paypal"
  | "pix"
  | "upi"
  | "wechat_pay"
  | (string & {});

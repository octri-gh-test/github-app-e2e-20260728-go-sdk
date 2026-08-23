export type SubscriptionHistoryReason = SubscriptionHistoryReasonEnum | null;

export type SubscriptionHistoryReasonEnum =
  | "cardless_trial_ended"
  | "import_issue"
  | "missing_consent"
  | "seller_request"
  | "customer_request"
  | "chargeback"
  | (string & {});

export type SubscriptionHistoryReasonQuery =
  | "cardless_trial_ended"
  | "import_issue"
  | "missing_consent"
  | "seller_request"
  | "customer_request"
  | "chargeback"
  | (string & {});

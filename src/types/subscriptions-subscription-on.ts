export type SubscriptionOnPaymentFailure = "prevent_change" | "apply_change" | (string & {});

export type SubscriptionOnResume =
  | "continue_existing_billing_period"
  | "start_new_billing_period"
  | (string & {});

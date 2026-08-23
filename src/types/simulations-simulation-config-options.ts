/**
 * Options to configure simulations based on the payment outcome.
 */
export interface SimulationConfigOptionsPayment {
  /**
   * Determines which webhooks are sent based on the outcome of the payment. If omitted, defaults to `success`.
   */
  paymentOutcome: SimulationConfigOptionsPaymentPaymentOutcome;
  /**
   * Determines which webhooks are sent based on what happens to the subscription when payment recovery attempts are exhausted. Only applies when `payment_outcome` is `failed`. If omitted, defaults to `null`.
   */
  dunningExhaustedAction: SimulationConfigOptionsPaymentDunningExhaustedAction | null;
}

export type SimulationConfigOptionsPaymentDunningExhaustedAction =
  | "subscription_paused"
  | "subscription_canceled"
  | (string & {});

/**
 * Options for when the payment outcome is failed.
 */
export interface SimulationConfigOptionsPaymentFailed {
  /**
   * Determines which webhooks are sent based on the outcome of the payment. If omitted, defaults to `success`.
   */
  paymentOutcome?: SimulationConfigOptionsPaymentFailedPaymentOutcome;
  /**
   * Determines which webhooks are sent based on what happens to the subscription when payment recovery attempts are exhausted. If omitted, defaults to `subscription_canceled`.
   */
  dunningExhaustedAction?: SimulationConfigOptionsPaymentFailedDunningExhaustedAction;
}

export type SimulationConfigOptionsPaymentFailedDunningExhaustedAction =
  | "subscription_paused"
  | "subscription_canceled"
  | (string & {});

export type SimulationConfigOptionsPaymentFailedPaymentOutcome = "failed" | (string & {});

export type SimulationConfigOptionsPaymentPaymentOutcome =
  | "success"
  | "recovered_existing_payment_method"
  | "recovered_updated_payment_method"
  | "failed"
  | (string & {});

/**
 * Options for when the payment is recovered from an existing payment method.
 */
export interface SimulationConfigOptionsPaymentRecoveredExisting {
  /**
   * Determines which webhooks are sent based on the outcome of the payment. If omitted, defaults to `success`.
   */
  paymentOutcome?: SimulationConfigOptionsPaymentRecoveredExistingPaymentOutcome;
  /**
   * Determines which webhooks are sent based on what happens to the subscription when payment recovery attempts are exhausted. Only applies when `payment_outcome` is `failed`. If omitted, defaults to `null`.
   */
  dunningExhaustedAction?: null;
}

export type SimulationConfigOptionsPaymentRecoveredExistingPaymentOutcome =
  | "recovered_existing_payment_method"
  | (string & {});

/**
 * Options for when the payment is recovered from an updated payment method.
 */
export interface SimulationConfigOptionsPaymentRecoveredUpdated {
  /**
   * Determines which webhooks are sent based on the outcome of the payment. If omitted, defaults to `success`.
   */
  paymentOutcome?: SimulationConfigOptionsPaymentRecoveredUpdatedPaymentOutcome;
  /**
   * Determines which webhooks are sent based on what happens to the subscription when payment recovery attempts are exhausted. Only applies when `payment_outcome` is `failed`. If omitted, defaults to `null`.
   */
  dunningExhaustedAction?: null;
}

export type SimulationConfigOptionsPaymentRecoveredUpdatedPaymentOutcome =
  | "recovered_updated_payment_method"
  | (string & {});

/**
 * Options for when the payment outcome is successful.
 */
export interface SimulationConfigOptionsPaymentSuccess {
  /**
   * Determines which webhooks are sent based on the outcome of the payment. If omitted, defaults to `success`.
   */
  paymentOutcome?: SimulationConfigOptionsPaymentSuccessPaymentOutcome;
  /**
   * Determines which webhooks are sent based on what happens to the subscription when payment recovery attempts are exhausted. Only applies when `payment_outcome` is `failed`. If omitted, defaults to `null`.
   */
  dunningExhaustedAction?: null;
}

export type SimulationConfigOptionsPaymentSuccessPaymentOutcome = "success" | (string & {});

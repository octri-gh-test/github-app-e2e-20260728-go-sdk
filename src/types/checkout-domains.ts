import type { CreatedAt, UpdatedAt } from "./shared";

/**
 * Represents a checkout domain entity.
 */
export interface CheckoutDomain {
  /**
   * Required API value serialized in the `id` wire field.
   */
  id: CheckoutDomainId;
  /**
   * Checkout domain name.
   */
  domain: CheckoutDomainHost;
  /**
   * Required API value serialized in the `status` wire field.
   */
  status: CheckoutDomainApprovalStatus;
  /**
   * Required API value serialized in the `payment_method_verification` wire field.
   */
  paymentMethodVerification: CheckoutDomainPaymentMethodVerification;
  /**
   * Required API value serialized in the `created_at` wire field.
   */
  createdAt: CreatedAt;
  /**
   * Required API value serialized in the `updated_at` wire field.
   */
  updatedAt: UpdatedAt;
}

/**
 * Apple Pay verification status for this checkout domain.
 */
export interface CheckoutDomainApplePayVerification {
  /**
   * Payment method verification status for this checkout domain.
   */
  status: CheckoutDomainPaymentMethodVerificationStatus;
}

export type CheckoutDomainApprovalStatus =
  | "pending_review"
  | "approved"
  | "rejected"
  | "in_review"
  | "action_required"
  | (string & {});

export type CheckoutDomainApprovalStatusQuery =
  | "pending_review"
  | "approved"
  | "rejected"
  | "in_review"
  | "action_required"
  | (string & {});

export type CheckoutDomainHost = string;

export type CheckoutDomainId = string;

export type CheckoutDomainPaymentMethod = "apple_pay" | (string & {});

/**
 * Payment method verification status for this checkout domain.
 */
export interface CheckoutDomainPaymentMethodVerification {
  /**
   * Apple Pay verification status for this checkout domain.
   */
  applePay: CheckoutDomainApplePayVerification;
}

export type CheckoutDomainPaymentMethodVerificationStatus =
  | "verified"
  | "unverified"
  | (string & {});

/**
 * Represents a request to verify a payment method for a checkout domain.
 */
export interface CheckoutDomainVerifyPaymentMethod {
  /**
   * Payment method to verify. Currently only apple_pay is supported.
   */
  paymentMethod: CheckoutDomainPaymentMethod;
}

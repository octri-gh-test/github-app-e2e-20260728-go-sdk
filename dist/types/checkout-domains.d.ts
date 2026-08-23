import type { CreatedAt, UpdatedAt } from "./shared";
/**
 * Represents a checkout domain entity.
 */
export interface CheckoutDomain {
    id: CheckoutDomainId;
    /**
     * Checkout domain name.
     */
    domain: CheckoutDomainHost;
    status: CheckoutDomainApprovalStatus;
    paymentMethodVerification: CheckoutDomainPaymentMethodVerification;
    createdAt: CreatedAt;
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
export type CheckoutDomainApprovalStatus = "pending_review" | "approved" | "rejected" | "in_review" | "action_required";
export type CheckoutDomainApprovalStatusQuery = "pending_review" | "approved" | "rejected" | "in_review" | "action_required";
export type CheckoutDomainHost = string;
export type CheckoutDomainId = string;
export type CheckoutDomainPaymentMethod = "apple_pay";
/**
 * Payment method verification status for this checkout domain.
 */
export interface CheckoutDomainPaymentMethodVerification {
    /**
     * Apple Pay verification status for this checkout domain.
     */
    applePay: CheckoutDomainApplePayVerification;
}
export type CheckoutDomainPaymentMethodVerificationStatus = "verified" | "unverified";
/**
 * Represents a request to verify a payment method for a checkout domain.
 */
export interface CheckoutDomainVerifyPaymentMethod {
    /**
     * Payment method to verify. Currently only apple_pay is supported.
     */
    paymentMethod: CheckoutDomainPaymentMethod;
}

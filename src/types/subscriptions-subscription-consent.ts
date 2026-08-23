import type { CreatedAt, TimePeriod, Timestamp } from "./shared";

/**
 * Represents a specific condition under which explicit customer consent is, or was, mandated for a subscription renewal.
 */
export interface SubscriptionConsentRequirement {
  /**
   * Unique Paddle ID for this subscription consent requirement entity, prefixed with `subconreq_`.
   */
  id: SubscriptionConsentRequirementId;
  /**
   * Type of consent required for successful renewal.
   */
  requirement: SubscriptionConsentRequirementType;
  /**
   * Status of this consent requirement.
   */
  status: SubscriptionConsentRequirementStatus;
  /**
   * Required API value serialized in the `created_at` wire field.
   */
  createdAt: CreatedAt;
  /**
   * Period during which consent for this subscription can be granted. `null` if there is no `next_billed_at` or the consent requirement does not apply to the current billing period.
   */
  consentPeriod: TimePeriod | null;
  /**
   * RFC 3339 datetime string of when the customer granted their consent. `null` if not yet granted.
   */
  grantedAt: Timestamp | null;
  /**
   * RFC 3339 datetime string of when consent was voided or no longer required. `null` if not voided.
   */
  voidedAt: Timestamp | null;
}

export type SubscriptionConsentRequirementId = string;

export type SubscriptionConsentRequirementStatus = "pending" | "granted" | "voided" | (string & {});

export type SubscriptionConsentRequirementType =
  | "trial_ending"
  | "introductory_discount_ending"
  | (string & {});

import type { SubscriptionId } from "./shared";

import type {
  SimulationConfigEntitiesSubscriptionCreation,
  SimulationConfigEntitiesSubscriptionCreationItems,
  SimulationConfigEntitiesSubscriptionCreationNoPrices,
  SimulationConfigEntitiesSubscriptionCreationTransaction,
} from "./simulations-simulation-config-entities";

import type {
  SimulationConfigOptionsPayment,
  SimulationConfigOptionsPaymentFailed,
  SimulationConfigOptionsPaymentRecoveredExisting,
  SimulationConfigOptionsPaymentRecoveredUpdated,
  SimulationConfigOptionsPaymentSuccess,
} from "./simulations-simulation-config-options";

/**
 * Configuration for subscription canceled simulations.
 */
export interface SimulationConfigSubscriptionCancellation {
  /**
   * Adds details of existing Paddle entities to webhook payloads sent in the simulation.
   */
  entities: SimulationConfigSubscriptionCancellationEntities;
  /**
   * Options that determine which webhooks are sent as part of a simulation.
   */
  options: SimulationConfigSubscriptionCancellationOptions;
}

/**
 * Configuration for subscription canceled simulations.
 */
export interface SimulationConfigSubscriptionCancellationConfigCreate {
  /**
   * Adds details of existing Paddle entities to webhook payloads sent in the simulation.
   */
  entities?: SimulationConfigSubscriptionCancellationEntitiesCreate;
  /**
   * Options that determine which webhooks are sent as part of a simulation.
   */
  options?: SimulationConfigSubscriptionCancellationOptionsCreate;
}

/**
 * Configuration for subscription canceled simulations.
 */
export interface SimulationConfigSubscriptionCancellationCreate {
  /**
   * Configuration for subscription canceled simulations.
   */
  subscriptionCancellation?: SimulationConfigSubscriptionCancellationConfigCreate;
  /**
   * Optional `null` value serialized in the `subscription_creation` wire field.
   */
  subscriptionCreation?: null;
  /**
   * Optional `null` value serialized in the `subscription_pause` wire field.
   */
  subscriptionPause?: null;
  /**
   * Optional `null` value serialized in the `subscription_renewal` wire field.
   */
  subscriptionRenewal?: null;
  /**
   * Optional `null` value serialized in the `subscription_resume` wire field.
   */
  subscriptionResume?: null;
}

/**
 * Adds details of existing Paddle entities to webhook payloads sent in the simulation.
 */
export interface SimulationConfigSubscriptionCancellationEntities {
  /**
   * Paddle ID of a subscription to simulate as canceled. Adds details of that subscription to webhook payloads.
   */
  subscriptionId: SubscriptionId | null;
}

/**
 * Adds details of existing Paddle entities to webhook payloads sent in the simulation.
 */
export interface SimulationConfigSubscriptionCancellationEntitiesCreate {
  /**
   * Paddle ID of a subscription to simulate as canceled. Adds details of that subscription to webhook payloads.
   */
  subscriptionId?: SubscriptionId | null;
}

/**
 * Options that determine which webhooks are sent as part of a simulation.
 */
export interface SimulationConfigSubscriptionCancellationOptions {
  /**
   * Determines which webhooks are sent based on when the subscription is paused or canceled. If omitted, defaults to `immediately`.
   */
  effectiveFrom: SimulationConfigSubscriptionCancellationOptionsEffectiveFrom;
  /**
   * Whether a simulated subscription has a past due transaction (`true`) or not (`false`), which determines whether events occur for canceling past due transactions. If omitted, defaults to `false`.
   */
  hasPastDueTransaction: boolean;
}

/**
 * Options that determine which webhooks are sent as part of a simulation.
 */
export interface SimulationConfigSubscriptionCancellationOptionsCreate {
  /**
   * Determines which webhooks are sent based on when the subscription is paused or canceled. If omitted, defaults to `immediately`.
   */
  effectiveFrom?: SimulationConfigSubscriptionCancellationOptionsEffectiveFrom;
  /**
   * Whether a simulated subscription has a past due transaction (`true`) or not (`false`), which determines whether events occur for canceling past due transactions. If omitted, defaults to `false`.
   */
  hasPastDueTransaction?: boolean;
}

export type SimulationConfigSubscriptionCancellationOptionsEffectiveFrom =
  | "next_billing_period"
  | "immediately"
  | (string & {});

/**
 * Configuration for subscription creation simulations.
 */
export interface SimulationConfigSubscriptionCreation {
  /**
   * Adds details of existing Paddle entities to webhook payloads sent in the simulation.
   */
  entities: SimulationConfigEntitiesSubscriptionCreation;
  /**
   * Options that determine which webhooks are sent as part of a simulation.
   */
  options: SimulationConfigSubscriptionCreationOptions;
}

/**
 * Configuration for subscription creation simulations.
 */
export interface SimulationConfigSubscriptionCreationCreate {
  /**
   * Configuration for subscription creation simulations.
   */
  subscriptionCreation?: SimulationConfigSubscriptionCreationCreateSubscriptionCreation;
  /**
   * Optional `null` value serialized in the `subscription_cancellation` wire field.
   */
  subscriptionCancellation?: null;
  /**
   * Optional `null` value serialized in the `subscription_pause` wire field.
   */
  subscriptionPause?: null;
  /**
   * Optional `null` value serialized in the `subscription_renewal` wire field.
   */
  subscriptionRenewal?: null;
  /**
   * Optional `null` value serialized in the `subscription_resume` wire field.
   */
  subscriptionResume?: null;
}

/**
 * Configuration for subscription creation simulations.
 */
export interface SimulationConfigSubscriptionCreationCreateSubscriptionCreation {
  /**
   * Adds details of existing Paddle entities to webhook payloads sent in the simulation.
   */
  entities?:
    | SimulationConfigEntitiesSubscriptionCreationNoPrices
    | SimulationConfigEntitiesSubscriptionCreationItems
    | SimulationConfigEntitiesSubscriptionCreationTransaction;
  /**
   * Options that determine which webhooks are sent as part of a simulation.
   */
  options?: SimulationConfigSubscriptionCreationOptionsCreate;
}

/**
 * Options to configure subscription creation simulations.
 */
export interface SimulationConfigSubscriptionCreationOptions {
  /**
   * Determines which webhooks are sent based on whether a new or existing customer subscribes, and how their details are entered if they're an existing customer. If omitted, defaults to `new`.
   */
  customerSimulatedAs: SimulationConfigSubscriptionCreationOptionsCustomerSimulatedAs;
  /**
   * Determines which webhooks are sent based on whether a new, existing, or no business was provided. If omitted, defaults to `not_provided`.
   */
  businessSimulatedAs: SimulationConfigSubscriptionCreationOptionsBusinessSimulatedAs;
  /**
   * Determines which webhooks are sent based on whether a discount is used and how it's entered. If omitted, defaults to `not_provided`.
   */
  discountSimulatedAs: SimulationConfigSubscriptionCreationOptionsDiscountSimulatedAs;
}

export type SimulationConfigSubscriptionCreationOptionsBusinessSimulatedAs =
  | "not_provided"
  | "new"
  | "existing_details_prefilled"
  | (string & {});

/**
 * Options to configure subscription creation simulations.
 */
export interface SimulationConfigSubscriptionCreationOptionsCreate {
  /**
   * Determines which webhooks are sent based on whether a new or existing customer subscribes, and how their details are entered if they're an existing customer. If omitted, defaults to `new`.
   */
  customerSimulatedAs?: SimulationConfigSubscriptionCreationOptionsCustomerSimulatedAs;
  /**
   * Determines which webhooks are sent based on whether a new, existing, or no business was provided. If omitted, defaults to `not_provided`.
   */
  businessSimulatedAs?: SimulationConfigSubscriptionCreationOptionsBusinessSimulatedAs;
  /**
   * Determines which webhooks are sent based on whether a discount is used and how it's entered. If omitted, defaults to `not_provided`.
   */
  discountSimulatedAs?: SimulationConfigSubscriptionCreationOptionsDiscountSimulatedAs;
}

export type SimulationConfigSubscriptionCreationOptionsCustomerSimulatedAs =
  | "new"
  | "existing_email_matched"
  | "existing_details_prefilled"
  | (string & {});

export type SimulationConfigSubscriptionCreationOptionsDiscountSimulatedAs =
  | "not_provided"
  | "prefilled"
  | "entered_by_customer"
  | (string & {});

/**
 * Configuration for subscription paused simulations.
 */
export interface SimulationConfigSubscriptionPause {
  /**
   * Adds details of existing Paddle entities to webhook payloads sent in the simulation.
   */
  entities: SimulationConfigSubscriptionPauseEntities;
  /**
   * Options that determine which webhooks are sent as part of a simulation.
   */
  options: SimulationConfigSubscriptionPauseOptions;
}

/**
 * Configuration for subscription paused simulations.
 */
export interface SimulationConfigSubscriptionPauseConfigCreate {
  /**
   * Adds details of existing Paddle entities to webhook payloads sent in the simulation.
   */
  entities?: SimulationConfigSubscriptionPauseEntitiesConfigCreate;
  /**
   * Options that determine which webhooks are sent as part of a simulation.
   */
  options?: SimulationConfigSubscriptionPauseOptionsConfigCreate;
}

/**
 * Configuration for subscription paused simulations.
 */
export interface SimulationConfigSubscriptionPauseCreate {
  /**
   * Configuration for subscription paused simulations.
   */
  subscriptionPause?: SimulationConfigSubscriptionPauseConfigCreate;
  /**
   * Optional `null` value serialized in the `subscription_cancellation` wire field.
   */
  subscriptionCancellation?: null;
  /**
   * Optional `null` value serialized in the `subscription_creation` wire field.
   */
  subscriptionCreation?: null;
  /**
   * Optional `null` value serialized in the `subscription_renewal` wire field.
   */
  subscriptionRenewal?: null;
  /**
   * Optional `null` value serialized in the `subscription_resume` wire field.
   */
  subscriptionResume?: null;
}

/**
 * Adds details of existing Paddle entities to webhook payloads sent in the simulation.
 */
export interface SimulationConfigSubscriptionPauseEntities {
  /**
   * Paddle ID of a subscription to simulate as paused. Adds details of that subscription to webhook payloads.
   */
  subscriptionId: SubscriptionId | null;
}

/**
 * Adds details of existing Paddle entities to webhook payloads sent in the simulation.
 */
export interface SimulationConfigSubscriptionPauseEntitiesConfigCreate {
  /**
   * Paddle ID of a subscription to simulate as paused. Adds details of that subscription to webhook payloads.
   */
  subscriptionId?: SubscriptionId | null;
}

/**
 * Options that determine which webhooks are sent as part of a simulation.
 */
export interface SimulationConfigSubscriptionPauseOptions {
  /**
   * Determines which webhooks are sent based on when the subscription is paused or canceled. If omitted, defaults to `immediately`.
   */
  effectiveFrom: SimulationConfigSubscriptionPauseOptionsEffectiveFrom;
  /**
   * Whether a simulated subscription has a past due transaction (`true`) or not (`false`), which determines whether events occur for canceling past due transactions. If omitted, defaults to `false`.
   */
  hasPastDueTransaction: boolean;
}

/**
 * Options that determine which webhooks are sent as part of a simulation.
 */
export interface SimulationConfigSubscriptionPauseOptionsConfigCreate {
  /**
   * Determines which webhooks are sent based on when the subscription is paused or canceled. If omitted, defaults to `immediately`.
   */
  effectiveFrom?: SimulationConfigSubscriptionPauseOptionsEffectiveFrom;
  /**
   * Whether a simulated subscription has a past due transaction (`true`) or not (`false`), which determines whether events occur for canceling past due transactions. If omitted, defaults to `false`.
   */
  hasPastDueTransaction?: boolean;
}

export type SimulationConfigSubscriptionPauseOptionsEffectiveFrom =
  | "next_billing_period"
  | "immediately"
  | (string & {});

/**
 * Configuration for subscription renewed simulations.
 */
export interface SimulationConfigSubscriptionRenewal {
  /**
   * Adds details of existing Paddle entities to webhook payloads sent in the simulation.
   */
  entities: SimulationConfigSubscriptionRenewalEntities;
  /**
   * Options that determine which webhooks are sent as part of a simulation.
   */
  options: SimulationConfigOptionsPayment;
}

/**
 * Configuration for subscription renewed simulations.
 */
export interface SimulationConfigSubscriptionRenewalCreate {
  /**
   * Configuration for subscription renewed simulations.
   */
  subscriptionRenewal?: SimulationConfigSubscriptionRenewalCreateSubscriptionRenewal;
  /**
   * Optional `null` value serialized in the `subscription_cancellation` wire field.
   */
  subscriptionCancellation?: null;
  /**
   * Optional `null` value serialized in the `subscription_creation` wire field.
   */
  subscriptionCreation?: null;
  /**
   * Optional `null` value serialized in the `subscription_pause` wire field.
   */
  subscriptionPause?: null;
  /**
   * Optional `null` value serialized in the `subscription_resume` wire field.
   */
  subscriptionResume?: null;
}

/**
 * Configuration for subscription renewed simulations.
 */
export interface SimulationConfigSubscriptionRenewalCreateSubscriptionRenewal {
  /**
   * Adds details of existing Paddle entities to webhook payloads sent in the simulation.
   */
  entities?: SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalEntities;
  /**
   * Options that determine which webhooks are sent as part of a simulation.
   */
  options?:
    | SimulationConfigOptionsPaymentSuccess
    | SimulationConfigOptionsPaymentFailed
    | SimulationConfigOptionsPaymentRecoveredExisting
    | SimulationConfigOptionsPaymentRecoveredUpdated;
}

/**
 * Adds details of existing Paddle entities to webhook payloads sent in the simulation.
 */
export interface SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalEntities {
  /**
   * Paddle ID of a subscription to simulate as renewed. Adds details of that subscription to webhook payloads.
   */
  subscriptionId?: SubscriptionId | null;
}

/**
 * Adds details of existing Paddle entities to webhook payloads sent in the simulation.
 */
export interface SimulationConfigSubscriptionRenewalEntities {
  /**
   * Paddle ID of a subscription to simulate as renewed. Adds details of that subscription to webhook payloads.
   */
  subscriptionId: SubscriptionId | null;
}

/**
 * Configuration for subscription resumed simulations.
 */
export interface SimulationConfigSubscriptionResume {
  /**
   * Adds details of existing Paddle entities to webhook payloads sent in the simulation.
   */
  entities: SimulationConfigSubscriptionResumeEntities;
  /**
   * Options that determine which webhooks are sent as part of a simulation.
   */
  options: SimulationConfigOptionsPayment;
}

/**
 * Configuration for subscription resumed simulations.
 */
export interface SimulationConfigSubscriptionResumeCreate {
  /**
   * Configuration for subscription resumed simulations.
   */
  subscriptionResume?: SimulationConfigSubscriptionResumeCreateSubscriptionResume;
  /**
   * Optional `null` value serialized in the `subscription_cancellation` wire field.
   */
  subscriptionCancellation?: null;
  /**
   * Optional `null` value serialized in the `subscription_creation` wire field.
   */
  subscriptionCreation?: null;
  /**
   * Optional `null` value serialized in the `subscription_pause` wire field.
   */
  subscriptionPause?: null;
  /**
   * Optional `null` value serialized in the `subscription_renewal` wire field.
   */
  subscriptionRenewal?: null;
}

/**
 * Configuration for subscription resumed simulations.
 */
export interface SimulationConfigSubscriptionResumeCreateSubscriptionResume {
  /**
   * Adds details of existing Paddle entities to webhook payloads sent in the simulation.
   */
  entities?: SimulationConfigSubscriptionResumeCreateSubscriptionResumeEntities;
  /**
   * Options that determine which webhooks are sent as part of a simulation.
   */
  options?:
    | SimulationConfigOptionsPaymentSuccess
    | SimulationConfigOptionsPaymentFailed
    | SimulationConfigOptionsPaymentRecoveredExisting
    | SimulationConfigOptionsPaymentRecoveredUpdated;
}

/**
 * Adds details of existing Paddle entities to webhook payloads sent in the simulation.
 */
export interface SimulationConfigSubscriptionResumeCreateSubscriptionResumeEntities {
  /**
   * Paddle ID of a subscription to simulate as resumed. Adds details of that subscription to webhook payloads.
   */
  subscriptionId?: SubscriptionId | null;
}

/**
 * Adds details of existing Paddle entities to webhook payloads sent in the simulation.
 */
export interface SimulationConfigSubscriptionResumeEntities {
  /**
   * Paddle ID of a subscription to simulate as resumed. Adds details of that subscription to webhook payloads.
   */
  subscriptionId: SubscriptionId | null;
}

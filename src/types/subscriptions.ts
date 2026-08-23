import type { ExternalId } from "./shared";

export type ActionSource =
  | "system"
  | "api"
  | "dashboard"
  | "customer_portal"
  | "support_bot"
  | "retain"
  | "checkout"
  | "external_provider"
  | "paddle_classic"
  | "unknown"
  | (string & {});

export type CollectionModeQuery = "automatic" | "manual" | (string & {});

/**
 * Typed representation of the `EmptyObject` API schema.
 */
export type EmptyObject = Record<string, never>;

/**
 * Import information for the subscription entity. `null` if this entity is not imported.
 */
export interface ImportMetaSubscription {
  /**
   * Optional API value serialized in the `external_id` wire field.
   */
  externalId?: ExternalId | null;
  /**
   * Name of the platform or provider where this entity was imported from.
   */
  importedFrom: string;
}

export type ScheduledChangeActionQuery = "cancel" | "pause" | "resume" | "none" | (string & {});

export type StatusSubscription =
  | "active"
  | "canceled"
  | "past_due"
  | "paused"
  | "trialing"
  | (string & {});

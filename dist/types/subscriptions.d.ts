import type { ExternalId } from "./shared";
export type ActionSource = "system" | "api" | "dashboard" | "customer_portal" | "support_bot" | "retain" | "checkout" | "external_provider" | "paddle_classic" | "unknown";
export type CollectionModeQuery = "automatic" | "manual";
export interface EmptyObject {
}
/**
 * Import information for the subscription entity. `null` if this entity is not imported.
 */
export interface ImportMetaSubscription {
    externalId?: ExternalId | null;
    /**
     * Name of the platform or provider where this entity was imported from.
     */
    importedFrom: string;
}
export type ScheduledChangeActionQuery = "cancel" | "pause" | "resume" | "none";
export type StatusSubscription = "active" | "canceled" | "past_due" | "paused" | "trialing";

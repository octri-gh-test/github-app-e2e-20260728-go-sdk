import type { CreatedAt, Timestamp, UpdatedAt } from "./shared";
/**
 * Represents a client-side token entity.
 */
export interface ClientToken {
    /**
     * Unique Paddle ID for this client-side token entity, prefixed with `ctkn_`. Not used for Paddle.js authentication; use `token` for authentication.
     */
    id: ClientTokenId;
    token: ClientTokenToken;
    /**
     * Short name of this client-side token. Typically unique and human-identifiable.
     */
    name: ClientTokenName;
    description: ClientTokenDescription | null;
    status: ClientTokenStatus;
    /**
     * RFC 3339 datetime string of when this client-side token was revoked. `null` if not revoked.
     */
    revokedAt: Timestamp | null;
    createdAt: CreatedAt;
    updatedAt: UpdatedAt;
}
/**
 * Represents a client-side token entity.
 */
export interface ClientTokenCreate {
    /**
     * Short name of this client-side token. Typically unique and human-identifiable.
     */
    name: ClientTokenName;
    description?: ClientTokenDescription | null;
}
export type ClientTokenDescription = string;
export type ClientTokenId = string;
export type ClientTokenName = string;
export type ClientTokensStatusQuery = "active" | "revoked";
export type ClientTokenStatus = "active" | "revoked";
export type ClientTokenToken = string;
/**
 * Represents a client-side token entity.
 */
export interface ClientTokenUpdate {
    status: ClientTokenStatus;
}

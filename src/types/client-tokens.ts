import type { CreatedAt, Timestamp, UpdatedAt } from "./shared";

/**
 * Represents a client-side token entity.
 */
export interface ClientToken {
  /**
   * Unique Paddle ID for this client-side token entity, prefixed with `ctkn_`. Not used for Paddle.js authentication; use `token` for authentication.
   */
  id: ClientTokenId;
  /**
   * Required API value serialized in the `token` wire field.
   */
  token: ClientTokenToken;
  /**
   * Short name of this client-side token. Typically unique and human-identifiable.
   */
  name: ClientTokenName;
  /**
   * Required API value serialized in the `description` wire field.
   */
  description: ClientTokenDescription | null;
  /**
   * Required API value serialized in the `status` wire field.
   */
  status: ClientTokenStatus;
  /**
   * RFC 3339 datetime string of when this client-side token was revoked. `null` if not revoked.
   */
  revokedAt: Timestamp | null;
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
 * Represents a client-side token entity.
 */
export interface ClientTokenCreate {
  /**
   * Short name of this client-side token. Typically unique and human-identifiable.
   */
  name: ClientTokenName;
  /**
   * Optional API value serialized in the `description` wire field.
   */
  description?: ClientTokenDescription | null;
}

export type ClientTokenDescription = string;

export type ClientTokenId = string;

export type ClientTokenName = string;

export type ClientTokensStatusQuery = "active" | "revoked" | (string & {});

export type ClientTokenStatus = "active" | "revoked" | (string & {});

export type ClientTokenToken = string;

/**
 * Represents a client-side token entity.
 */
export interface ClientTokenUpdate {
  /**
   * Required API value serialized in the `status` wire field.
   */
  status: ClientTokenStatus;
}

/**
 * New or changed entity.
 */
export type EventData = Record<string, unknown>;

export type EventId = string;

/**
 * Represents an event type.
 */
export interface EventType {
  /**
   * Required API value serialized in the `name` wire field.
   */
  name: EventTypeName;
  /**
   * Short description of this event type.
   */
  description: string;
  /**
   * Group for this event type. Typically the entity that this event relates to.
   */
  group: string;
  /**
   * List of API versions that this event type supports.
   */
  availableVersions: number[];
}

export type EventTypeName =
  | "address.created"
  | "address.imported"
  | "address.updated"
  | "adjustment.created"
  | "adjustment.updated"
  | "api_key.created"
  | "api_key.expired"
  | "api_key.expiring"
  | "api_key.revoked"
  | "api_key.updated"
  | "api_key_exposure.created"
  | "business.created"
  | "business.imported"
  | "business.updated"
  | "client_token.created"
  | "client_token.revoked"
  | "client_token.updated"
  | "customer.created"
  | "customer.imported"
  | "customer.updated"
  | "discount.created"
  | "discount.imported"
  | "discount.updated"
  | "discount_group.created"
  | "discount_group.updated"
  | "payment_method.saved"
  | "payment_method.deleted"
  | "payout.created"
  | "payout.paid"
  | "price.created"
  | "price.imported"
  | "price.updated"
  | "product.created"
  | "product.imported"
  | "product.updated"
  | "report.created"
  | "report.updated"
  | "subscription.activated"
  | "subscription.canceled"
  | "subscription.created"
  | "subscription.imported"
  | "subscription.past_due"
  | "subscription.paused"
  | "subscription.resumed"
  | "subscription.trialing"
  | "subscription.updated"
  | "transaction.billed"
  | "transaction.canceled"
  | "transaction.completed"
  | "transaction.created"
  | "transaction.paid"
  | "transaction.past_due"
  | "transaction.payment_failed"
  | "transaction.ready"
  | "transaction.revised"
  | "transaction.updated"
  | (string & {});

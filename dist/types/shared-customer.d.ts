import type { CreatedAt, CustomData, Email, ImportMeta, Name, UpdatedAt } from "./shared";
import type { Status } from "./shared-status";
/**
 * Represents a customer entity.
 */
export interface Customer {
    id: CustomerId;
    /**
     * Full name of this customer. Required when creating transactions where `collection_mode` is `manual` (invoices).
     */
    name: Name | null;
    /**
     * Email address for this customer.
     */
    email: Email;
    /**
     * Whether this customer opted into marketing from you. `false` unless customers check the marketing consent box
     * when using Paddle Checkout. Set automatically by Paddle.
     */
    marketingConsent: boolean;
    status: Status;
    /**
     * Your own structured key-value data.
     */
    customData: CustomData | null;
    /**
     * Valid IETF BCP 47 short form locale tag. If omitted, defaults to `en`.
     */
    locale: string;
    createdAt: CreatedAt;
    updatedAt: UpdatedAt;
    /**
     * Import information for this entity. `null` if this entity is not imported.
     */
    importMeta: ImportMeta | null;
}
export type CustomerId = string;

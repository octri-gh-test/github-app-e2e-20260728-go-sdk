import type { CreatedAt, CustomData, Email, ImportMeta, Name, UpdatedAt } from "./shared";
import type { CustomerId } from "./shared-customer";
import type { Status } from "./shared-status";
/**
 * Represents a business entity.
 */
export interface Business {
    id: BusinessId;
    /**
     * Paddle ID for the customer related to this business, prefixed with `cus_`.
     */
    customerId: CustomerId;
    /**
     * Name of this business.
     */
    name: Name;
    /**
     * Company number for this business.
     */
    companyNumber: string | null;
    /**
     * Tax or VAT Number for this business.
     */
    taxIdentifier: string | null;
    status: Status;
    /**
     * List of contacts related to this business, typically used for sending invoices.
     */
    contacts: BusinessContactsItem[];
    createdAt: CreatedAt;
    updatedAt: UpdatedAt;
    /**
     * Your own structured key-value data.
     */
    customData: CustomData | null;
    /**
     * Import information for this entity. `null` if this entity is not imported.
     */
    importMeta: ImportMeta | null;
}
export interface BusinessContactsItem {
    /**
     * Full name of this contact.
     */
    name: Name;
    /**
     * Email address for this contact.
     */
    email: Email;
}
export type BusinessId = string;

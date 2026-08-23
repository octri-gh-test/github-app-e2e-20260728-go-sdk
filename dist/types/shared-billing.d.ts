import type { Duration } from "./shared-duration";
/**
 * Details for invoicing. Required if `collection_mode` is `manual`.
 */
export interface BillingDetails {
    /**
     * Whether the related transaction may be paid using Paddle Checkout. If omitted when creating a transaction, defaults to `false`.
     */
    enableCheckout: boolean;
    /**
     * Customer purchase order number. Appears on invoice documents.
     */
    purchaseOrderNumber: string;
    /**
     * Notes or other information to include on this invoice. Appears on invoice documents.
     */
    additionalInformation: string | null;
    /**
     * How long a customer has to pay this invoice once issued.
     */
    paymentTerms: Duration;
}
/**
 * Details for invoicing. Required if `collection_mode` is `manual`.
 */
export interface BillingDetailsUpdate {
    /**
     * Whether the related transaction may be paid using Paddle Checkout.
     */
    enableCheckout?: boolean;
    /**
     * Customer purchase order number. Appears on invoice documents.
     */
    purchaseOrderNumber?: string;
    /**
     * Notes or other information to include on this invoice. Appears on invoice documents.
     */
    additionalInformation?: string | null;
    /**
     * How long a customer has to pay this invoice once issued.
     */
    paymentTerms?: Duration;
}

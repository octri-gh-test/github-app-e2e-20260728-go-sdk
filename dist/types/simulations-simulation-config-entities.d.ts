import type { AddressId } from "./shared-address";
import type { BusinessId } from "./shared-business";
import type { CustomerId } from "./shared-customer";
import type { DiscountId } from "./shared-discount";
import type { PaymentMethodId } from "./shared-payment";
import type { TransactionId } from "./shared-transaction";
import type { SubscriptionItemCreateWithPriceId, SubscriptionItemWithPriceId } from "./simulations-subscription";
/**
 * Configuration resources for subscription creation simulations
 */
export interface SimulationConfigEntitiesSubscriptionCreation {
    /**
     * Paddle ID of a customer. Adds customer details to webhook payloads.
     */
    customerId: CustomerId | null;
    /**
     * Paddle ID of an address. Adds address details to webhook payloads. Requires `customer_id`.
     */
    addressId: AddressId | null;
    /**
     * Paddle ID of a business. Adds business details to webhook payloads. Requires `customer_id`.
     */
    businessId: BusinessId | null;
    /**
     * Paddle ID of a payment method. Adds payment method details to webhook payloads. Requires `customer_id`.
     */
    paymentMethodId: PaymentMethodId | null;
    /**
     * Paddle ID of a discount. Adds discount details (including price calculations) to webhook payloads. Requires `items` or `transaction_id` for the discount to be applied.
     */
    discountId: DiscountId | null;
    /**
     * Paddle ID of a transaction. Bases the subscription on the transaction.
     */
    transactionId: TransactionId | null;
    /**
     * Items to include on the simulated subscription. Only existing products and prices can be simulated. Non-catalog items aren't supported. At least one recurring price must be provided.
     */
    items: SubscriptionItemWithPriceId[] | null;
}
/**
 * Configuration resources for subscription creation simulations with items
 */
export interface SimulationConfigEntitiesSubscriptionCreationItems {
    /**
     * Paddle ID of a customer. Adds customer details to webhook payloads.
     */
    customerId?: CustomerId | null;
    /**
     * Paddle ID of an address. Adds address details to webhook payloads. Requires `customer_id`.
     */
    addressId?: AddressId | null;
    /**
     * Paddle ID of a business. Adds business details to webhook payloads. Requires `customer_id`.
     */
    businessId?: BusinessId | null;
    /**
     * Paddle ID of a payment method. Adds payment method details to webhook payloads. Requires `customer_id`.
     */
    paymentMethodId?: PaymentMethodId | null;
    /**
     * Paddle ID of a discount. Adds discount details (including price calculations) to webhook payloads. Requires `items` or `transaction_id` for the discount to be applied.
     */
    discountId?: DiscountId | null;
    /**
     * Items to include on the simulated subscription. Only existing products and prices can be simulated. Non-catalog items aren't supported. At least one recurring price must be provided.
     */
    items?: SubscriptionItemCreateWithPriceId[];
    /**
     * Paddle ID of an existing transaction. Simulates passing a transaction ID to Paddle.js.
     */
    transactionId?: null;
}
/**
 * Configuration resources for subscription creation simulations
 */
export interface SimulationConfigEntitiesSubscriptionCreationNoPrices {
    /**
     * Paddle ID of a customer. Adds customer details to webhook payloads.
     */
    customerId?: CustomerId | null;
    /**
     * Paddle ID of an address. Adds address details to webhook payloads. Requires `customer_id`.
     */
    addressId?: AddressId | null;
    /**
     * Paddle ID of a business. Adds business details to webhook payloads. Requires `customer_id`.
     */
    businessId?: BusinessId | null;
    /**
     * Paddle ID of a payment method. Adds payment method details to webhook payloads. Requires `customer_id`.
     */
    paymentMethodId?: PaymentMethodId | null;
    /**
     * Paddle ID of an existing discount to apply to the simulated subscription.
     */
    discountId?: DiscountId | null;
    /**
     * Items for the simulated subscription. Only existing products and prices can be simulated. Non-catalog items are not supported
     */
    items?: null;
    /**
     * Paddle ID of an existing transaction. Simulates passing a transaction ID to Paddle.js.
     */
    transactionId?: null;
}
/**
 * Configuration resources for subscription creation simulations with existing transaction
 */
export interface SimulationConfigEntitiesSubscriptionCreationTransaction {
    /**
     * Paddle ID of a customer. Adds customer details to webhook payloads.
     */
    customerId?: CustomerId | null;
    /**
     * Paddle ID of an address. Adds address details to webhook payloads. Requires `customer_id`.
     */
    addressId?: AddressId | null;
    /**
     * Paddle ID of a business. Adds business details to webhook payloads. Requires `customer_id`.
     */
    businessId?: BusinessId | null;
    /**
     * Paddle ID of a payment method. Adds payment method details to webhook payloads. Requires `customer_id`.
     */
    paymentMethodId?: PaymentMethodId | null;
    /**
     * Paddle ID of a discount. Adds discount details (including price calculations) to webhook payloads. Requires `items` or `transaction_id` for the discount to be applied.
     */
    discountId?: DiscountId | null;
    /**
     * Paddle ID of a transaction. Bases the subscription from this transaction.
     */
    transactionId?: TransactionId;
    /**
     * Items to include on the simulated subscription. Only existing products and prices can be simulated. Non-catalog items aren't supported. At least one recurring price must be provided.
     */
    items?: null;
}

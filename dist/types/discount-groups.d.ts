import type { Status } from "./shared-status";
/**
 * Represents a discount group entity when creating discount groups.
 */
export interface DiscountGroupCreate {
    /**
     * Name of this discount group, typically something short and memorable for categorization. Not shown to customers.
     */
    name: string;
}
/**
 * Represents a discount group entity when updating discount groups.
 */
export interface DiscountGroupUpdate {
    /**
     * Whether this entity can be used in Paddle.
     */
    status?: Status;
    /**
     * Name of this discount group, typically something short and memorable for categorization. Not shown to customers.
     */
    name?: string;
}

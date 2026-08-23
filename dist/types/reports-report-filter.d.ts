import type { BalanceMovementType, Operator } from "./reports";
import type { Timestamp } from "./shared";
import type { AdjustmentAction, AdjustmentStatus } from "./shared-adjustment";
/**
 * Filter criteria for this report. If omitted when creating, reports are filtered to include data updated in the last 30 days. This means `updated_at` is greater than or equal to (`gte`) the date 30 days ago from the time the report was generated.
 */
export interface ReportFilterAdjustments {
    /**
     * Field name to filter by.
     */
    name: ReportFilterAdjustmentsName;
    /**
     * Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.
     */
    operator: Operator | null;
    /**
     * Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.
     */
    value: AdjustmentStatus[] | AdjustmentAction[] | Timestamp | Date | string[] | string;
}
/**
 * Filter criteria for this report. If omitted when creating, reports are filtered to include data updated in the last 30 days. This means `updated_at` is greater than or equal to (`gte`) the date 30 days ago from the time the report was generated.
 */
export interface ReportFilterAdjustmentsCreate {
    /**
     * Field name to filter by.
     */
    name?: ReportFilterAdjustmentsName;
    /**
     * Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.
     */
    operator?: Operator | null;
    /**
     * Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.
     */
    value?: AdjustmentStatus[] | AdjustmentAction[] | Timestamp | Date | string[] | string;
}
export type ReportFilterAdjustmentsName = "action" | "currency_code" | "status" | "updated_at";
/**
 * List of filters applied to this report.
 */
export interface ReportFilterBalance {
    /**
     * Field name to filter by.
     */
    name: ReportFilterBalanceName;
    /**
     * Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.
     */
    operator: Operator | null;
    /**
     * Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.
     */
    value: string[];
}
/**
 * List of filters applied to this report.
 */
export interface ReportFilterBalanceCreate {
    /**
     * Field name to filter by.
     */
    name?: ReportFilterBalanceName;
    /**
     * Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.
     */
    operator?: Operator | null;
    /**
     * Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.
     */
    value?: string[];
}
export type ReportFilterBalanceName = "updated_at";
/**
 * List of filters applied to this report.
 */
export interface ReportFilterCheckouts {
    /**
     * Field name to filter by.
     */
    name: ReportFilterCheckoutsName;
    /**
     * Operator to use when filtering. Valid when filtering by `checkout_created_at` (must be `gte` or `lt`), `null` otherwise.
     */
    operator: Operator | null;
    /**
     * Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.
     */
    value: string[];
}
/**
 * List of filters applied to this report.
 */
export interface ReportFilterCheckoutsCreate {
    /**
     * Field name to filter by.
     */
    name?: ReportFilterCheckoutsName;
    /**
     * Operator to use when filtering. Valid when filtering by `checkout_created_at` (must be `gte` or `lt`), `null` otherwise.
     */
    operator?: Operator | null;
    /**
     * Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.
     */
    value?: string[];
}
export type ReportFilterCheckoutsName = "checkout_created_at" | "customer_country_code";
/**
 * List of filters applied to this report.
 */
export interface ReportFilterDiscounts {
    /**
     * Field name to filter by.
     */
    name: ReportFilterDiscountsItemName;
    /**
     * Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.
     */
    operator: Operator | null;
    /**
     * Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.
     */
    value: string[];
}
/**
 * List of filters applied to this report.
 */
export interface ReportFilterDiscountsCreate {
    /**
     * Field name to filter by.
     */
    name?: ReportFilterDiscountsItemName;
    /**
     * Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.
     */
    operator?: Operator | null;
    /**
     * Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.
     */
    value?: string[];
}
export type ReportFilterDiscountsItemName = "type" | "status" | "updated_at";
/**
 * List of filters applied to this report.
 */
export interface ReportFilterProductsPrices {
    /**
     * Field name to filter by.
     */
    name: ReportFilterProductsPricesName;
    /**
     * Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.
     */
    operator: Operator | null;
    /**
     * Value to filter by.
     */
    value: string[];
}
/**
 * List of filters applied to this report.
 */
export interface ReportFilterProductsPricesCreate {
    /**
     * Field name to filter by.
     */
    name?: ReportFilterProductsPricesName;
    /**
     * Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.
     */
    operator?: Operator | null;
    /**
     * Value to filter by.
     */
    value?: string[];
}
export type ReportFilterProductsPricesName = "product_status" | "price_status" | "product_type" | "price_type" | "product_updated_at" | "price_updated_at";
/**
 * List of filters applied to this report.
 */
export interface ReportFilterReconciliation {
    /**
     * Field name to filter by.
     */
    name: ReportFilterReconciliationName;
    /**
     * Operator to use when filtering. Valid when filtering by `transaction_updated_at` or `balance_movement_date`, must be `null` otherwise.
     */
    operator: Operator | null;
    /**
     * Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.
     */
    value: string[] | string | BalanceMovementType[];
}
/**
 * List of filters applied to this report.
 */
export interface ReportFilterReconciliationCreate {
    /**
     * Field name to filter by.
     */
    name?: ReportFilterReconciliationName;
    /**
     * Operator to use when filtering. Valid when filtering by `transaction_updated_at` or `balance_movement_date`, must be `null` otherwise.
     */
    operator?: Operator | null;
    /**
     * Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.
     */
    value?: string[] | string | BalanceMovementType[];
}
export type ReportFilterReconciliationName = "remittance_reference" | "transaction_updated_at" | "balance_movement_date" | "balance_movement_type";
/**
 * TransactionsReportFilters
 */
export interface ReportFilterTransactions {
    /**
     * Field name to filter by.
     */
    name: ReportFilterTransactionsItemName;
    /**
     * Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.
     */
    operator: Operator | null;
    /**
     * Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.
     */
    value: string[];
}
/**
 * TransactionsReportFiltersCreate
 */
export interface ReportFilterTransactionsCreate {
    /**
     * Field name to filter by.
     */
    name?: ReportFilterTransactionsItemName;
    /**
     * Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.
     */
    operator?: Operator | null;
    /**
     * Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.
     */
    value?: string[];
}
export type ReportFilterTransactionsItemName = "collection_mode" | "currency_code" | "origin" | "status" | "updated_at";

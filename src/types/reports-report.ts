import type {
  ReportAdjustmentsCreateModel,
  ReportAdjustmentsModel,
} from "./reports-report-adjustments";

import type { ReportBalanceCreateModel, ReportBalanceModel } from "./reports-report-balance";

import type { ReportCheckoutsCreateModel, ReportCheckoutsModel } from "./reports-report-checkouts";

import type { ReportDiscountsCreateModel, ReportDiscountsModel } from "./reports-report-discounts";

import type {
  ReportPayoutReconciliationCreateModel,
  ReportPayoutReconciliationModel,
} from "./reports-report-payout";

import type {
  ReportProductsPricesCreateModel,
  ReportProductsPricesModel,
} from "./reports-report-products";

import type {
  ReportTransactionsCreateModel,
  ReportTransactionsModel,
} from "./reports-report-transactions";

export type Report =
  | ReportAdjustmentsModel
  | ReportTransactionsModel
  | ReportProductsPricesModel
  | ReportDiscountsModel
  | ReportBalanceModel
  | ReportPayoutReconciliationModel
  | ReportCheckoutsModel;

export type ReportCreate =
  | ReportAdjustmentsCreateModel
  | ReportTransactionsCreateModel
  | ReportProductsPricesCreateModel
  | ReportDiscountsCreateModel
  | ReportBalanceCreateModel
  | ReportPayoutReconciliationCreateModel
  | ReportCheckoutsCreateModel;

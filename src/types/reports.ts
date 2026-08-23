export type BalanceMovementType =
  | "rebate"
  | "swift_fee"
  | "sale"
  | "refund"
  | "chargeback_warning"
  | "chargeback_warning_reverse"
  | "chargeback"
  | "chargeback_reverse"
  | "credit"
  | (string & {});

export type Operator = "lt" | "gte" | (string & {});

export type PaddleId = string;

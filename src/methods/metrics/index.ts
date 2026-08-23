export * from "./monthlyRecurringRevenue";
export * from "./activeSubscribers";
export * from "./monthlyRecurringRevenueChange";
export * from "./revenue";
export * from "./refunds";
export * from "./chargebacks";
export * from "./checkoutConversion";
import type { ClientConfig } from "../../client";

import { MetricsMonthlyRecurringRevenueNamespace } from "./monthlyRecurringRevenue";
import { MetricsActiveSubscribersNamespace } from "./activeSubscribers";
import { MetricsMonthlyRecurringRevenueChangeNamespace } from "./monthlyRecurringRevenueChange";
import { MetricsRevenueNamespace } from "./revenue";
import { MetricsRefundsNamespace } from "./refunds";
import { MetricsChargebacksNamespace } from "./chargebacks";
import { MetricsCheckoutConversionNamespace } from "./checkoutConversion";

export class MetricsNamespace {
  readonly monthlyRecurringRevenue: MetricsMonthlyRecurringRevenueNamespace;
  readonly activeSubscribers: MetricsActiveSubscribersNamespace;
  readonly monthlyRecurringRevenueChange: MetricsMonthlyRecurringRevenueChangeNamespace;
  readonly revenue: MetricsRevenueNamespace;
  readonly refunds: MetricsRefundsNamespace;
  readonly chargebacks: MetricsChargebacksNamespace;
  readonly checkoutConversion: MetricsCheckoutConversionNamespace;

  constructor(config: ClientConfig) {
    this.monthlyRecurringRevenue = new MetricsMonthlyRecurringRevenueNamespace(config);
    this.activeSubscribers = new MetricsActiveSubscribersNamespace(config);
    this.monthlyRecurringRevenueChange = new MetricsMonthlyRecurringRevenueChangeNamespace(config);
    this.revenue = new MetricsRevenueNamespace(config);
    this.refunds = new MetricsRefundsNamespace(config);
    this.chargebacks = new MetricsChargebacksNamespace(config);
    this.checkoutConversion = new MetricsCheckoutConversionNamespace(config);
  }
}

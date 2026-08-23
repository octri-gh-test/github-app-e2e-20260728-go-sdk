import type { ClientConfig, LoggingConfig } from "./client";
import { CustomersNamespace } from "./methods/customers";
import { AdjustmentsNamespace } from "./methods/adjustments";
import { CheckoutDomainsNamespace } from "./methods/checkoutDomains";
import { ClientTokensNamespace } from "./methods/clientTokens";
import { DiscountGroupsNamespace } from "./methods/discountGroups";
import { DiscountsNamespace } from "./methods/discounts";
import { EventTypesNamespace } from "./methods/eventTypes";
import { EventsNamespace } from "./methods/events";
import { IpsNamespace } from "./methods/ips";
import { MetricsNamespace } from "./methods/metrics";
import { NotificationSettingsNamespace } from "./methods/notificationSettings";
import { NotificationsNamespace } from "./methods/notifications";
import { PricesNamespace } from "./methods/prices";
import { PricingPreviewNamespace } from "./methods/pricingPreview";
import { ProductsNamespace } from "./methods/products";
import { ReportsNamespace } from "./methods/reports";
import { SimulationTypesNamespace } from "./methods/simulationTypes";
import { SimulationsNamespace } from "./methods/simulations";
import { SubscriptionsNamespace } from "./methods/subscriptions";
import { TransactionsNamespace } from "./methods/transactions";

export class Paddle {
  private readonly _config: ClientConfig;
  readonly customers: CustomersNamespace;
  readonly adjustments: AdjustmentsNamespace;
  readonly checkoutDomains: CheckoutDomainsNamespace;
  readonly clientTokens: ClientTokensNamespace;
  readonly discountGroups: DiscountGroupsNamespace;
  readonly discounts: DiscountsNamespace;
  readonly eventTypes: EventTypesNamespace;
  readonly events: EventsNamespace;
  readonly ips: IpsNamespace;
  readonly metrics: MetricsNamespace;
  readonly notificationSettings: NotificationSettingsNamespace;
  readonly notifications: NotificationsNamespace;
  readonly prices: PricesNamespace;
  readonly pricingPreview: PricingPreviewNamespace;
  readonly products: ProductsNamespace;
  readonly reports: ReportsNamespace;
  readonly simulationTypes: SimulationTypesNamespace;
  readonly simulations: SimulationsNamespace;
  readonly subscriptions: SubscriptionsNamespace;
  readonly transactions: TransactionsNamespace;

  constructor(config: ClientConfig) {
    this._config = config;
    this.customers = new CustomersNamespace(config);
    this.adjustments = new AdjustmentsNamespace(config);
    this.checkoutDomains = new CheckoutDomainsNamespace(config);
    this.clientTokens = new ClientTokensNamespace(config);
    this.discountGroups = new DiscountGroupsNamespace(config);
    this.discounts = new DiscountsNamespace(config);
    this.eventTypes = new EventTypesNamespace(config);
    this.events = new EventsNamespace(config);
    this.ips = new IpsNamespace(config);
    this.metrics = new MetricsNamespace(config);
    this.notificationSettings = new NotificationSettingsNamespace(config);
    this.notifications = new NotificationsNamespace(config);
    this.prices = new PricesNamespace(config);
    this.pricingPreview = new PricingPreviewNamespace(config);
    this.products = new ProductsNamespace(config);
    this.reports = new ReportsNamespace(config);
    this.simulationTypes = new SimulationTypesNamespace(config);
    this.simulations = new SimulationsNamespace(config);
    this.subscriptions = new SubscriptionsNamespace(config);
    this.transactions = new TransactionsNamespace(config);
  }

  /**
   * Turns SDK logging on and configures it. Logging is OFF by default — this
   * SDK reports nothing until you call this (or construct the client with
   * `logging: { enabled: true }`). The reporting endpoint is already baked in,
   * so `setLoggingConfig({})` is enough. Pass `{ enabled: false }` to turn it off.
   */
  setLoggingConfig(config: LoggingConfig): void {
    this._config.logging = { ...this._config.logging, enabled: true, ...config };
  }
}

import {
  listAddresses,
  createAddress,
  getAddress,
  updateAddress,
} from "./methods/customers/addresses";
import { listAdjustments, createAdjustment } from "./methods/adjustments";
import { getAdjustmentCreditNote } from "./methods/adjustments/creditNote";
import {
  listBusinesses,
  createBusiness,
  getBusiness,
  updateBusiness,
} from "./methods/customers/businesses";
import {
  listCheckoutDomains,
  getCheckoutDomain,
  deleteCheckoutDomain,
} from "./methods/checkoutDomains";
import { verifyCheckoutDomainPaymentMethod } from "./methods/checkoutDomains/verifyPaymentMethod";
import {
  listClientTokens,
  createClientToken,
  getClientToken,
  updateClientToken,
} from "./methods/clientTokens";
import { listCustomers, createCustomer, getCustomer, updateCustomer } from "./methods/customers";
import { listCreditBalances } from "./methods/customers/creditBalances";
import { generateCustomerAuthenticationToken } from "./methods/customers/authToken";
import { createCustomerPortalSession } from "./methods/customers/portalSessions";
import {
  listDiscountGroups,
  createDiscountGroup,
  getDiscountGroup,
  updateDiscountGroup,
} from "./methods/discountGroups";
import { listDiscounts, createDiscount, getDiscount, updateDiscount } from "./methods/discounts";
import { listEventTypes } from "./methods/eventTypes";
import { listEvents } from "./methods/events";
import { getIpAddresses } from "./methods/ips";
import { getMetricsMonthlyRecurringRevenue } from "./methods/metrics/monthlyRecurringRevenue";
import { getMetricsActiveSubscribers } from "./methods/metrics/activeSubscribers";
import { getMetricsMonthlyRecurringRevenueChange } from "./methods/metrics/monthlyRecurringRevenueChange";
import { getMetricsRevenue } from "./methods/metrics/revenue";
import { getMetricsRefunds } from "./methods/metrics/refunds";
import { getMetricsChargebacks } from "./methods/metrics/chargebacks";
import { getMetricsCheckoutConversion } from "./methods/metrics/checkoutConversion";
import {
  listNotificationSettings,
  createNotificationSetting,
  getNotificationSetting,
  updateNotificationSetting,
  deleteNotificationSetting,
} from "./methods/notificationSettings";
import { listNotifications, getNotification } from "./methods/notifications";
import { listNotificationLogs } from "./methods/notifications/logs";
import { replayNotification } from "./methods/notifications/replay";
import {
  listCustomerPaymentMethods,
  getCustomerPaymentMethod,
  deleteCustomerPaymentMethod,
} from "./methods/customers/paymentMethods";
import { listPrices, createPrice, getPrice, updatePrice } from "./methods/prices";
import { previewPrices } from "./methods/pricingPreview";
import { listProducts, createProduct, getProduct, updateProduct } from "./methods/products";
import { listReports, createReport, getReport } from "./methods/reports";
import { getReportCsv } from "./methods/reports/downloadUrl";
import { listSimulationTypes } from "./methods/simulationTypes";
import {
  listSimulations,
  createSimulation,
  getSimulation,
  updateSimulation,
} from "./methods/simulations";
import {
  listSimulationRuns,
  createSimulationRun,
  getSimulationRun,
} from "./methods/simulations/runs";
import { listSimulationsEvents, getSimulationEvent } from "./methods/simulations/runs/events";
import { replaySimulationRunEvent } from "./methods/simulations/runs/events/replay";
import { listSubscriptionHistory } from "./methods/subscriptions/history";
import { listSubscriptions, getSubscription, updateSubscription } from "./methods/subscriptions";
import { cancelSubscription } from "./methods/subscriptions/cancel";
import { pauseSubscription } from "./methods/subscriptions/pause";
import { resumeSubscription } from "./methods/subscriptions/resume";
import { activateSubscription } from "./methods/subscriptions/activate";
import { getSubscriptionUpdatePaymentMethodTransaction } from "./methods/subscriptions/updatePaymentMethodTransaction";
import { previewSubscriptionUpdate } from "./methods/subscriptions/preview";
import { createSubscriptionCharge } from "./methods/subscriptions/charge";
import { previewSubscriptionCharge } from "./methods/subscriptions/charge/preview";
import {
  listTransactions,
  createTransaction,
  getTransaction,
  updateTransaction,
} from "./methods/transactions";
import { previewTransactionCreate } from "./methods/transactions/preview";
import { reviseTransaction } from "./methods/transactions/revise";
import { getTransactionInvoice } from "./methods/transactions/invoice";
export { configureClient, getClientConfig, setLoggingConfig, getLoggingConfig } from "./client";

export const customers = {
  list: (...args: Parameters<typeof listCustomers>) => listCustomers(...args),
  create: (...args: Parameters<typeof createCustomer>) => createCustomer(...args),
  get: (...args: Parameters<typeof getCustomer>) => getCustomer(...args),
  update: (...args: Parameters<typeof updateCustomer>) => updateCustomer(...args),
  addresses: {
    list: (...args: Parameters<typeof listAddresses>) => listAddresses(...args),
    create: (...args: Parameters<typeof createAddress>) => createAddress(...args),
    get: (...args: Parameters<typeof getAddress>) => getAddress(...args),
    update: (...args: Parameters<typeof updateAddress>) => updateAddress(...args),
  },
  businesses: {
    list: (...args: Parameters<typeof listBusinesses>) => listBusinesses(...args),
    create: (...args: Parameters<typeof createBusiness>) => createBusiness(...args),
    get: (...args: Parameters<typeof getBusiness>) => getBusiness(...args),
    update: (...args: Parameters<typeof updateBusiness>) => updateBusiness(...args),
  },
  creditBalances: {
    list: (...args: Parameters<typeof listCreditBalances>) => listCreditBalances(...args),
  },
  authToken: {
    generateCustomerAuthenticationToken: (
      ...args: Parameters<typeof generateCustomerAuthenticationToken>
    ) => generateCustomerAuthenticationToken(...args),
  },
  portalSessions: {
    createCustomer: (...args: Parameters<typeof createCustomerPortalSession>) =>
      createCustomerPortalSession(...args),
  },
  paymentMethods: {
    listCustomer: (...args: Parameters<typeof listCustomerPaymentMethods>) =>
      listCustomerPaymentMethods(...args),
    getCustomer: (...args: Parameters<typeof getCustomerPaymentMethod>) =>
      getCustomerPaymentMethod(...args),
    deleteCustomer: (...args: Parameters<typeof deleteCustomerPaymentMethod>) =>
      deleteCustomerPaymentMethod(...args),
  },
};
export const adjustments = {
  list: (...args: Parameters<typeof listAdjustments>) => listAdjustments(...args),
  create: (...args: Parameters<typeof createAdjustment>) => createAdjustment(...args),
  creditNote: {
    getAdjustment: (...args: Parameters<typeof getAdjustmentCreditNote>) =>
      getAdjustmentCreditNote(...args),
  },
};
export const checkoutDomains = {
  list: (...args: Parameters<typeof listCheckoutDomains>) => listCheckoutDomains(...args),
  get: (...args: Parameters<typeof getCheckoutDomain>) => getCheckoutDomain(...args),
  delete: (...args: Parameters<typeof deleteCheckoutDomain>) => deleteCheckoutDomain(...args),
  verifyPaymentMethod: {
    verifyCheckoutDomainPaymentMethod: (
      ...args: Parameters<typeof verifyCheckoutDomainPaymentMethod>
    ) => verifyCheckoutDomainPaymentMethod(...args),
  },
};
export const clientTokens = {
  list: (...args: Parameters<typeof listClientTokens>) => listClientTokens(...args),
  create: (...args: Parameters<typeof createClientToken>) => createClientToken(...args),
  get: (...args: Parameters<typeof getClientToken>) => getClientToken(...args),
  update: (...args: Parameters<typeof updateClientToken>) => updateClientToken(...args),
};
export const discountGroups = {
  list: (...args: Parameters<typeof listDiscountGroups>) => listDiscountGroups(...args),
  create: (...args: Parameters<typeof createDiscountGroup>) => createDiscountGroup(...args),
  get: (...args: Parameters<typeof getDiscountGroup>) => getDiscountGroup(...args),
  update: (...args: Parameters<typeof updateDiscountGroup>) => updateDiscountGroup(...args),
};
export const discounts = {
  list: (...args: Parameters<typeof listDiscounts>) => listDiscounts(...args),
  create: (...args: Parameters<typeof createDiscount>) => createDiscount(...args),
  get: (...args: Parameters<typeof getDiscount>) => getDiscount(...args),
  update: (...args: Parameters<typeof updateDiscount>) => updateDiscount(...args),
};
export const eventTypes = {
  list: (...args: Parameters<typeof listEventTypes>) => listEventTypes(...args),
};
export const events = {
  list: (...args: Parameters<typeof listEvents>) => listEvents(...args),
};
export const ips = {
  getAddresses: (...args: Parameters<typeof getIpAddresses>) => getIpAddresses(...args),
};
export const metrics = {
  monthlyRecurringRevenue: {
    getMetrics: (...args: Parameters<typeof getMetricsMonthlyRecurringRevenue>) =>
      getMetricsMonthlyRecurringRevenue(...args),
  },
  activeSubscribers: {
    getMetrics: (...args: Parameters<typeof getMetricsActiveSubscribers>) =>
      getMetricsActiveSubscribers(...args),
  },
  monthlyRecurringRevenueChange: {
    getMetrics: (...args: Parameters<typeof getMetricsMonthlyRecurringRevenueChange>) =>
      getMetricsMonthlyRecurringRevenueChange(...args),
  },
  revenue: {
    getMetrics: (...args: Parameters<typeof getMetricsRevenue>) => getMetricsRevenue(...args),
  },
  refunds: {
    getMetrics: (...args: Parameters<typeof getMetricsRefunds>) => getMetricsRefunds(...args),
  },
  chargebacks: {
    getMetrics: (...args: Parameters<typeof getMetricsChargebacks>) =>
      getMetricsChargebacks(...args),
  },
  checkoutConversion: {
    getMetrics: (...args: Parameters<typeof getMetricsCheckoutConversion>) =>
      getMetricsCheckoutConversion(...args),
  },
};
export const notificationSettings = {
  list: (...args: Parameters<typeof listNotificationSettings>) => listNotificationSettings(...args),
  create: (...args: Parameters<typeof createNotificationSetting>) =>
    createNotificationSetting(...args),
  get: (...args: Parameters<typeof getNotificationSetting>) => getNotificationSetting(...args),
  update: (...args: Parameters<typeof updateNotificationSetting>) =>
    updateNotificationSetting(...args),
  delete: (...args: Parameters<typeof deleteNotificationSetting>) =>
    deleteNotificationSetting(...args),
};
export const notifications = {
  list: (...args: Parameters<typeof listNotifications>) => listNotifications(...args),
  get: (...args: Parameters<typeof getNotification>) => getNotification(...args),
  logs: {
    listNotification: (...args: Parameters<typeof listNotificationLogs>) =>
      listNotificationLogs(...args),
  },
  replay: {
    notification: (...args: Parameters<typeof replayNotification>) => replayNotification(...args),
  },
};
export const prices = {
  list: (...args: Parameters<typeof listPrices>) => listPrices(...args),
  create: (...args: Parameters<typeof createPrice>) => createPrice(...args),
  get: (...args: Parameters<typeof getPrice>) => getPrice(...args),
  update: (...args: Parameters<typeof updatePrice>) => updatePrice(...args),
};
export const pricingPreview = {
  previewPrices: (...args: Parameters<typeof previewPrices>) => previewPrices(...args),
};
export const products = {
  list: (...args: Parameters<typeof listProducts>) => listProducts(...args),
  create: (...args: Parameters<typeof createProduct>) => createProduct(...args),
  get: (...args: Parameters<typeof getProduct>) => getProduct(...args),
  update: (...args: Parameters<typeof updateProduct>) => updateProduct(...args),
};
export const reports = {
  list: (...args: Parameters<typeof listReports>) => listReports(...args),
  create: (...args: Parameters<typeof createReport>) => createReport(...args),
  get: (...args: Parameters<typeof getReport>) => getReport(...args),
  downloadUrl: {
    getReportCsv: (...args: Parameters<typeof getReportCsv>) => getReportCsv(...args),
  },
};
export const simulationTypes = {
  list: (...args: Parameters<typeof listSimulationTypes>) => listSimulationTypes(...args),
};
export const simulations = {
  list: (...args: Parameters<typeof listSimulations>) => listSimulations(...args),
  create: (...args: Parameters<typeof createSimulation>) => createSimulation(...args),
  get: (...args: Parameters<typeof getSimulation>) => getSimulation(...args),
  update: (...args: Parameters<typeof updateSimulation>) => updateSimulation(...args),
  runs: {
    listSimulation: (...args: Parameters<typeof listSimulationRuns>) => listSimulationRuns(...args),
    createSimulation: (...args: Parameters<typeof createSimulationRun>) =>
      createSimulationRun(...args),
    getSimulation: (...args: Parameters<typeof getSimulationRun>) => getSimulationRun(...args),
    events: {
      listSimulations: (...args: Parameters<typeof listSimulationsEvents>) =>
        listSimulationsEvents(...args),
      getSimulation: (...args: Parameters<typeof getSimulationEvent>) =>
        getSimulationEvent(...args),
      replay: {
        simulationRunEvent: (...args: Parameters<typeof replaySimulationRunEvent>) =>
          replaySimulationRunEvent(...args),
      },
    },
  },
};
export const subscriptions = {
  list: (...args: Parameters<typeof listSubscriptions>) => listSubscriptions(...args),
  get: (...args: Parameters<typeof getSubscription>) => getSubscription(...args),
  update: (...args: Parameters<typeof updateSubscription>) => updateSubscription(...args),
  history: {
    listSubscription: (...args: Parameters<typeof listSubscriptionHistory>) =>
      listSubscriptionHistory(...args),
  },
  cancel: {
    subscription: (...args: Parameters<typeof cancelSubscription>) => cancelSubscription(...args),
  },
  pause: {
    subscription: (...args: Parameters<typeof pauseSubscription>) => pauseSubscription(...args),
  },
  resume: {
    subscription: (...args: Parameters<typeof resumeSubscription>) => resumeSubscription(...args),
  },
  activate: {
    subscription: (...args: Parameters<typeof activateSubscription>) =>
      activateSubscription(...args),
  },
  updatePaymentMethodTransaction: {
    getSubscription: (...args: Parameters<typeof getSubscriptionUpdatePaymentMethodTransaction>) =>
      getSubscriptionUpdatePaymentMethodTransaction(...args),
  },
  preview: {
    subscriptionUpdate: (...args: Parameters<typeof previewSubscriptionUpdate>) =>
      previewSubscriptionUpdate(...args),
  },
  charge: {
    createSubscription: (...args: Parameters<typeof createSubscriptionCharge>) =>
      createSubscriptionCharge(...args),
    preview: {
      subscriptionCharge: (...args: Parameters<typeof previewSubscriptionCharge>) =>
        previewSubscriptionCharge(...args),
    },
  },
};
export const transactions = {
  list: (...args: Parameters<typeof listTransactions>) => listTransactions(...args),
  create: (...args: Parameters<typeof createTransaction>) => createTransaction(...args),
  get: (...args: Parameters<typeof getTransaction>) => getTransaction(...args),
  update: (...args: Parameters<typeof updateTransaction>) => updateTransaction(...args),
  preview: {
    transactionCreate: (...args: Parameters<typeof previewTransactionCreate>) =>
      previewTransactionCreate(...args),
  },
  revise: {
    transaction: (...args: Parameters<typeof reviseTransaction>) => reviseTransaction(...args),
  },
  invoice: {
    getTransaction: (...args: Parameters<typeof getTransactionInvoice>) =>
      getTransactionInvoice(...args),
  },
};

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.transactions = exports.subscriptions = exports.simulations = exports.simulationTypes = exports.reports = exports.products = exports.pricingPreview = exports.prices = exports.notifications = exports.notificationSettings = exports.metrics = exports.ips = exports.events = exports.eventTypes = exports.discounts = exports.discountGroups = exports.clientTokens = exports.checkoutDomains = exports.adjustments = exports.customers = exports.getLoggingConfig = exports.setLoggingConfig = exports.getClientConfig = exports.configureClient = void 0;
const addresses_1 = require("./methods/customers/addresses");
const adjustments_1 = require("./methods/adjustments");
const creditNote_1 = require("./methods/adjustments/creditNote");
const businesses_1 = require("./methods/customers/businesses");
const checkoutDomains_1 = require("./methods/checkoutDomains");
const verifyPaymentMethod_1 = require("./methods/checkoutDomains/verifyPaymentMethod");
const clientTokens_1 = require("./methods/clientTokens");
const customers_1 = require("./methods/customers");
const creditBalances_1 = require("./methods/customers/creditBalances");
const authToken_1 = require("./methods/customers/authToken");
const portalSessions_1 = require("./methods/customers/portalSessions");
const discountGroups_1 = require("./methods/discountGroups");
const discounts_1 = require("./methods/discounts");
const eventTypes_1 = require("./methods/eventTypes");
const events_1 = require("./methods/events");
const ips_1 = require("./methods/ips");
const monthlyRecurringRevenue_1 = require("./methods/metrics/monthlyRecurringRevenue");
const activeSubscribers_1 = require("./methods/metrics/activeSubscribers");
const monthlyRecurringRevenueChange_1 = require("./methods/metrics/monthlyRecurringRevenueChange");
const revenue_1 = require("./methods/metrics/revenue");
const refunds_1 = require("./methods/metrics/refunds");
const chargebacks_1 = require("./methods/metrics/chargebacks");
const checkoutConversion_1 = require("./methods/metrics/checkoutConversion");
const notificationSettings_1 = require("./methods/notificationSettings");
const notifications_1 = require("./methods/notifications");
const logs_1 = require("./methods/notifications/logs");
const replay_1 = require("./methods/notifications/replay");
const paymentMethods_1 = require("./methods/customers/paymentMethods");
const prices_1 = require("./methods/prices");
const pricingPreview_1 = require("./methods/pricingPreview");
const products_1 = require("./methods/products");
const reports_1 = require("./methods/reports");
const downloadUrl_1 = require("./methods/reports/downloadUrl");
const simulationTypes_1 = require("./methods/simulationTypes");
const simulations_1 = require("./methods/simulations");
const runs_1 = require("./methods/simulations/runs");
const events_2 = require("./methods/simulations/runs/events");
const replay_2 = require("./methods/simulations/runs/events/replay");
const history_1 = require("./methods/subscriptions/history");
const subscriptions_1 = require("./methods/subscriptions");
const cancel_1 = require("./methods/subscriptions/cancel");
const pause_1 = require("./methods/subscriptions/pause");
const resume_1 = require("./methods/subscriptions/resume");
const activate_1 = require("./methods/subscriptions/activate");
const updatePaymentMethodTransaction_1 = require("./methods/subscriptions/updatePaymentMethodTransaction");
const preview_1 = require("./methods/subscriptions/preview");
const charge_1 = require("./methods/subscriptions/charge");
const preview_2 = require("./methods/subscriptions/charge/preview");
const transactions_1 = require("./methods/transactions");
const preview_3 = require("./methods/transactions/preview");
const revise_1 = require("./methods/transactions/revise");
const invoice_1 = require("./methods/transactions/invoice");
var client_1 = require("./client");
Object.defineProperty(exports, "configureClient", { enumerable: true, get: function () { return client_1.configureClient; } });
Object.defineProperty(exports, "getClientConfig", { enumerable: true, get: function () { return client_1.getClientConfig; } });
Object.defineProperty(exports, "setLoggingConfig", { enumerable: true, get: function () { return client_1.setLoggingConfig; } });
Object.defineProperty(exports, "getLoggingConfig", { enumerable: true, get: function () { return client_1.getLoggingConfig; } });
exports.customers = {
    list: (...args) => (0, customers_1.listCustomers)(...args),
    create: (...args) => (0, customers_1.createCustomer)(...args),
    get: (...args) => (0, customers_1.getCustomer)(...args),
    update: (...args) => (0, customers_1.updateCustomer)(...args),
    addresses: {
        list: (...args) => (0, addresses_1.listAddresses)(...args),
        create: (...args) => (0, addresses_1.createAddress)(...args),
        get: (...args) => (0, addresses_1.getAddress)(...args),
        update: (...args) => (0, addresses_1.updateAddress)(...args),
    },
    businesses: {
        list: (...args) => (0, businesses_1.listBusinesses)(...args),
        create: (...args) => (0, businesses_1.createBusiness)(...args),
        get: (...args) => (0, businesses_1.getBusiness)(...args),
        update: (...args) => (0, businesses_1.updateBusiness)(...args),
    },
    creditBalances: {
        list: (...args) => (0, creditBalances_1.listCreditBalances)(...args),
    },
    authToken: {
        generateCustomerAuthenticationToken: (...args) => (0, authToken_1.generateCustomerAuthenticationToken)(...args),
    },
    portalSessions: {
        createCustomer: (...args) => (0, portalSessions_1.createCustomerPortalSession)(...args),
    },
    paymentMethods: {
        listCustomer: (...args) => (0, paymentMethods_1.listCustomerPaymentMethods)(...args),
        getCustomer: (...args) => (0, paymentMethods_1.getCustomerPaymentMethod)(...args),
        deleteCustomer: (...args) => (0, paymentMethods_1.deleteCustomerPaymentMethod)(...args),
    },
};
exports.adjustments = {
    list: (...args) => (0, adjustments_1.listAdjustments)(...args),
    create: (...args) => (0, adjustments_1.createAdjustment)(...args),
    creditNote: {
        getAdjustment: (...args) => (0, creditNote_1.getAdjustmentCreditNote)(...args),
    },
};
exports.checkoutDomains = {
    list: (...args) => (0, checkoutDomains_1.listCheckoutDomains)(...args),
    get: (...args) => (0, checkoutDomains_1.getCheckoutDomain)(...args),
    delete: (...args) => (0, checkoutDomains_1.deleteCheckoutDomain)(...args),
    verifyPaymentMethod: {
        verifyCheckoutDomainPaymentMethod: (...args) => (0, verifyPaymentMethod_1.verifyCheckoutDomainPaymentMethod)(...args),
    },
};
exports.clientTokens = {
    list: (...args) => (0, clientTokens_1.listClientTokens)(...args),
    create: (...args) => (0, clientTokens_1.createClientToken)(...args),
    get: (...args) => (0, clientTokens_1.getClientToken)(...args),
    update: (...args) => (0, clientTokens_1.updateClientToken)(...args),
};
exports.discountGroups = {
    list: (...args) => (0, discountGroups_1.listDiscountGroups)(...args),
    create: (...args) => (0, discountGroups_1.createDiscountGroup)(...args),
    get: (...args) => (0, discountGroups_1.getDiscountGroup)(...args),
    update: (...args) => (0, discountGroups_1.updateDiscountGroup)(...args),
};
exports.discounts = {
    list: (...args) => (0, discounts_1.listDiscounts)(...args),
    create: (...args) => (0, discounts_1.createDiscount)(...args),
    get: (...args) => (0, discounts_1.getDiscount)(...args),
    update: (...args) => (0, discounts_1.updateDiscount)(...args),
};
exports.eventTypes = {
    list: (...args) => (0, eventTypes_1.listEventTypes)(...args),
};
exports.events = {
    list: (...args) => (0, events_1.listEvents)(...args),
};
exports.ips = {
    getAddresses: (...args) => (0, ips_1.getIpAddresses)(...args),
};
exports.metrics = {
    monthlyRecurringRevenue: {
        getMetrics: (...args) => (0, monthlyRecurringRevenue_1.getMetricsMonthlyRecurringRevenue)(...args),
    },
    activeSubscribers: {
        getMetrics: (...args) => (0, activeSubscribers_1.getMetricsActiveSubscribers)(...args),
    },
    monthlyRecurringRevenueChange: {
        getMetrics: (...args) => (0, monthlyRecurringRevenueChange_1.getMetricsMonthlyRecurringRevenueChange)(...args),
    },
    revenue: {
        getMetrics: (...args) => (0, revenue_1.getMetricsRevenue)(...args),
    },
    refunds: {
        getMetrics: (...args) => (0, refunds_1.getMetricsRefunds)(...args),
    },
    chargebacks: {
        getMetrics: (...args) => (0, chargebacks_1.getMetricsChargebacks)(...args),
    },
    checkoutConversion: {
        getMetrics: (...args) => (0, checkoutConversion_1.getMetricsCheckoutConversion)(...args),
    },
};
exports.notificationSettings = {
    list: (...args) => (0, notificationSettings_1.listNotificationSettings)(...args),
    create: (...args) => (0, notificationSettings_1.createNotificationSetting)(...args),
    get: (...args) => (0, notificationSettings_1.getNotificationSetting)(...args),
    update: (...args) => (0, notificationSettings_1.updateNotificationSetting)(...args),
    delete: (...args) => (0, notificationSettings_1.deleteNotificationSetting)(...args),
};
exports.notifications = {
    list: (...args) => (0, notifications_1.listNotifications)(...args),
    get: (...args) => (0, notifications_1.getNotification)(...args),
    logs: {
        listNotification: (...args) => (0, logs_1.listNotificationLogs)(...args),
    },
    replay: {
        notification: (...args) => (0, replay_1.replayNotification)(...args),
    },
};
exports.prices = {
    list: (...args) => (0, prices_1.listPrices)(...args),
    create: (...args) => (0, prices_1.createPrice)(...args),
    get: (...args) => (0, prices_1.getPrice)(...args),
    update: (...args) => (0, prices_1.updatePrice)(...args),
};
exports.pricingPreview = {
    previewPrices: (...args) => (0, pricingPreview_1.previewPrices)(...args),
};
exports.products = {
    list: (...args) => (0, products_1.listProducts)(...args),
    create: (...args) => (0, products_1.createProduct)(...args),
    get: (...args) => (0, products_1.getProduct)(...args),
    update: (...args) => (0, products_1.updateProduct)(...args),
};
exports.reports = {
    list: (...args) => (0, reports_1.listReports)(...args),
    create: (...args) => (0, reports_1.createReport)(...args),
    get: (...args) => (0, reports_1.getReport)(...args),
    downloadUrl: {
        getReportCsv: (...args) => (0, downloadUrl_1.getReportCsv)(...args),
    },
};
exports.simulationTypes = {
    list: (...args) => (0, simulationTypes_1.listSimulationTypes)(...args),
};
exports.simulations = {
    list: (...args) => (0, simulations_1.listSimulations)(...args),
    create: (...args) => (0, simulations_1.createSimulation)(...args),
    get: (...args) => (0, simulations_1.getSimulation)(...args),
    update: (...args) => (0, simulations_1.updateSimulation)(...args),
    runs: {
        listSimulation: (...args) => (0, runs_1.listSimulationRuns)(...args),
        createSimulation: (...args) => (0, runs_1.createSimulationRun)(...args),
        getSimulation: (...args) => (0, runs_1.getSimulationRun)(...args),
        events: {
            listSimulations: (...args) => (0, events_2.listSimulationsEvents)(...args),
            getSimulation: (...args) => (0, events_2.getSimulationEvent)(...args),
            replay: {
                simulationRunEvent: (...args) => (0, replay_2.replaySimulationRunEvent)(...args),
            },
        },
    },
};
exports.subscriptions = {
    list: (...args) => (0, subscriptions_1.listSubscriptions)(...args),
    get: (...args) => (0, subscriptions_1.getSubscription)(...args),
    update: (...args) => (0, subscriptions_1.updateSubscription)(...args),
    history: {
        listSubscription: (...args) => (0, history_1.listSubscriptionHistory)(...args),
    },
    cancel: {
        subscription: (...args) => (0, cancel_1.cancelSubscription)(...args),
    },
    pause: {
        subscription: (...args) => (0, pause_1.pauseSubscription)(...args),
    },
    resume: {
        subscription: (...args) => (0, resume_1.resumeSubscription)(...args),
    },
    activate: {
        subscription: (...args) => (0, activate_1.activateSubscription)(...args),
    },
    updatePaymentMethodTransaction: {
        getSubscription: (...args) => (0, updatePaymentMethodTransaction_1.getSubscriptionUpdatePaymentMethodTransaction)(...args),
    },
    preview: {
        subscriptionUpdate: (...args) => (0, preview_1.previewSubscriptionUpdate)(...args),
    },
    charge: {
        createSubscription: (...args) => (0, charge_1.createSubscriptionCharge)(...args),
        preview: {
            subscriptionCharge: (...args) => (0, preview_2.previewSubscriptionCharge)(...args),
        },
    },
};
exports.transactions = {
    list: (...args) => (0, transactions_1.listTransactions)(...args),
    create: (...args) => (0, transactions_1.createTransaction)(...args),
    get: (...args) => (0, transactions_1.getTransaction)(...args),
    update: (...args) => (0, transactions_1.updateTransaction)(...args),
    preview: {
        transactionCreate: (...args) => (0, preview_3.previewTransactionCreate)(...args),
    },
    revise: {
        transaction: (...args) => (0, revise_1.reviseTransaction)(...args),
    },
    invoice: {
        getTransaction: (...args) => (0, invoice_1.getTransactionInvoice)(...args),
    },
};

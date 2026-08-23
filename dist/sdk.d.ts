import { listAddresses, createAddress, getAddress, updateAddress } from "./methods/customers/addresses";
import { listAdjustments, createAdjustment } from "./methods/adjustments";
import { getAdjustmentCreditNote } from "./methods/adjustments/creditNote";
import { listBusinesses, createBusiness, getBusiness, updateBusiness } from "./methods/customers/businesses";
import { listCheckoutDomains, getCheckoutDomain, deleteCheckoutDomain } from "./methods/checkoutDomains";
import { verifyCheckoutDomainPaymentMethod } from "./methods/checkoutDomains/verifyPaymentMethod";
import { listClientTokens, createClientToken, getClientToken, updateClientToken } from "./methods/clientTokens";
import { listCustomers, createCustomer, getCustomer, updateCustomer } from "./methods/customers";
import { listCreditBalances } from "./methods/customers/creditBalances";
import { generateCustomerAuthenticationToken } from "./methods/customers/authToken";
import { createCustomerPortalSession } from "./methods/customers/portalSessions";
import { listDiscountGroups, createDiscountGroup, getDiscountGroup, updateDiscountGroup } from "./methods/discountGroups";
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
import { listNotificationSettings, createNotificationSetting, getNotificationSetting, updateNotificationSetting, deleteNotificationSetting } from "./methods/notificationSettings";
import { listNotifications, getNotification } from "./methods/notifications";
import { listNotificationLogs } from "./methods/notifications/logs";
import { replayNotification } from "./methods/notifications/replay";
import { listCustomerPaymentMethods, getCustomerPaymentMethod, deleteCustomerPaymentMethod } from "./methods/customers/paymentMethods";
import { listPrices, createPrice, getPrice, updatePrice } from "./methods/prices";
import { previewPrices } from "./methods/pricingPreview";
import { listProducts, createProduct, getProduct, updateProduct } from "./methods/products";
import { listReports, createReport, getReport } from "./methods/reports";
import { getReportCsv } from "./methods/reports/downloadUrl";
import { listSimulationTypes } from "./methods/simulationTypes";
import { listSimulations, createSimulation, getSimulation, updateSimulation } from "./methods/simulations";
import { listSimulationRuns, createSimulationRun, getSimulationRun } from "./methods/simulations/runs";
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
import { listTransactions, createTransaction, getTransaction, updateTransaction } from "./methods/transactions";
import { previewTransactionCreate } from "./methods/transactions/preview";
import { reviseTransaction } from "./methods/transactions/revise";
import { getTransactionInvoice } from "./methods/transactions/invoice";
export { configureClient, getClientConfig, setLoggingConfig, getLoggingConfig } from "./client";
export declare const customers: {
    list: (args_0: import("./methods/customers").ListCustomersParams) => Promise<{
        data: import("./types").Customer[];
        meta: import("./types").PaginatedMeta;
    }>;
    create: (args_0: import("./types").CustomerCreate) => Promise<{
        data: import("./types").Customer;
        meta: import("./types").Meta;
    }>;
    get: (args_0: import("./methods/customers").GetCustomerParams) => Promise<{
        data: import("./types").CustomerIncludes;
        meta: import("./types").Meta;
    }>;
    update: (args_0: import("./methods/customers").UpdateCustomerParams) => Promise<{
        data: import("./types").Customer;
        meta: import("./types").Meta;
    }>;
    addresses: {
        list: (args_0: import("./methods/customers").ListAddressesParams) => Promise<{
            data: import("./types").Address[];
            meta: import("./types").PaginatedMeta;
        }>;
        create: (args_0: import("./methods/customers").CreateAddressParams) => Promise<{
            data: import("./types").Address;
            meta: import("./types").Meta;
        }>;
        get: (args_0: import("./methods/customers").GetAddressParams) => Promise<{
            data: import("./types").Address;
            meta: import("./types").Meta;
        }>;
        update: (args_0: import("./methods/customers").UpdateAddressParams) => Promise<{
            data: import("./types").Address;
            meta: import("./types").Meta;
        }>;
    };
    businesses: {
        list: (args_0: import("./methods/customers").ListBusinessesParams) => Promise<{
            data: import("./types").Business[];
            meta: import("./types").PaginatedMeta;
        }>;
        create: (args_0: import("./methods/customers").CreateBusinessParams) => Promise<{
            data: import("./types").Business;
            meta: import("./types").Meta;
        }>;
        get: (args_0: import("./methods/customers").GetBusinessParams) => Promise<{
            data: import("./types").Business;
            meta: import("./types").Meta;
        }>;
        update: (args_0: import("./methods/customers").UpdateBusinessParams) => Promise<{
            data: import("./types").Business;
            meta: import("./types").Meta;
        }>;
    };
    creditBalances: {
        list: (args_0: import("./methods/customers").ListCreditBalancesParams) => Promise<{
            data: import("./types").CreditBalance[];
            meta: import("./types").Meta;
        }>;
    };
    authToken: {
        generateCustomerAuthenticationToken: (args_0: import("./methods/customers").GenerateCustomerAuthenticationTokenParams) => Promise<{
            data: import("./types").CustomerAuthenticationToken;
            meta: import("./types").Meta;
        }>;
    };
    portalSessions: {
        createCustomer: (args_0: import("./methods/customers").CreateCustomerPortalSessionParams) => Promise<{
            data: import("./types").CustomerPortalSession;
            meta: import("./types").Meta;
        }>;
    };
    paymentMethods: {
        listCustomer: (args_0: import("./methods/customers").ListCustomerPaymentMethodsParams) => Promise<{
            data: import("./types").CustomerPaymentMethod[];
            meta: import("./types").PaginatedMeta;
        }>;
        getCustomer: (args_0: import("./methods/customers").GetCustomerPaymentMethodParams) => Promise<{
            data: import("./types").CustomerPaymentMethod;
            meta: import("./types").Meta;
        }>;
        deleteCustomer: (args_0: import("./methods/customers").DeleteCustomerPaymentMethodParams) => Promise<any>;
    };
};
export declare const adjustments: {
    list: (args_0: import("./methods/adjustments").ListAdjustmentsParams) => Promise<{
        data: import("./types").Adjustment[];
        meta: import("./types").PaginatedMeta;
    }>;
    create: (args_0: import("./types").AdjustmentCreate) => Promise<{
        data: import("./types").Adjustment;
        meta: import("./types").Meta;
    }>;
    creditNote: {
        getAdjustment: (args_0: import("./methods/adjustments").GetAdjustmentCreditNoteParams) => Promise<{
            data: import("./types").AdjustmentCreditNotePdf;
            meta: import("./types").Meta;
        }>;
    };
};
export declare const checkoutDomains: {
    list: (args_0: import("./methods/checkoutDomains").ListCheckoutDomainsParams) => Promise<{
        data: import("./types").CheckoutDomain[];
        meta: import("./types").PaginatedMeta;
    }>;
    get: (args_0: import("./methods/checkoutDomains").GetCheckoutDomainParams) => Promise<{
        data: import("./types").CheckoutDomain;
        meta: import("./types").Meta;
    }>;
    delete: (args_0: import("./methods/checkoutDomains").DeleteCheckoutDomainParams) => Promise<any>;
    verifyPaymentMethod: {
        verifyCheckoutDomainPaymentMethod: (args_0: import("./methods/checkoutDomains").VerifyCheckoutDomainPaymentMethodParams) => Promise<{
            data: import("./types").CheckoutDomain;
            meta: import("./types").Meta;
        }>;
    };
};
export declare const clientTokens: {
    list: (args_0: import("./methods/clientTokens").ListClientTokensParams) => Promise<{
        data: import("./types").ClientToken[];
        meta: import("./types").PaginatedMeta;
    }>;
    create: (args_0: import("./types").ClientTokenCreate) => Promise<{
        data: import("./types").ClientToken;
        meta: import("./types").Meta;
    }>;
    get: (args_0: import("./methods/clientTokens").GetClientTokenParams) => Promise<{
        data: import("./types").ClientToken;
        meta: import("./types").Meta;
    }>;
    update: (args_0: import("./methods/clientTokens").UpdateClientTokenParams) => Promise<{
        data: import("./types").ClientToken;
        meta: import("./types").Meta;
    }>;
};
export declare const discountGroups: {
    list: (args_0: import("./methods/discountGroups").ListDiscountGroupsParams) => Promise<{
        data: import("./types").DiscountGroup[];
        meta: import("./types").PaginatedMeta;
    }>;
    create: (args_0: import("./types").DiscountGroupCreate) => Promise<{
        data: import("./types").DiscountGroup;
        meta: import("./types").Meta;
    }>;
    get: (args_0: import("./methods/discountGroups").GetDiscountGroupParams) => Promise<{
        data: import("./types").DiscountGroup;
        meta: import("./types").Meta;
    }>;
    update: (args_0: import("./methods/discountGroups").UpdateDiscountGroupParams) => Promise<{
        data: import("./types").DiscountGroup;
        meta: import("./types").Meta;
    }>;
};
export declare const discounts: {
    list: (args_0: import("./methods/discounts").ListDiscountsParams) => Promise<{
        data: import("./types").DiscountIncludes[];
        meta: import("./types").PaginatedMeta;
    }>;
    create: (args_0: import("./types").DiscountCreate) => Promise<{
        data: import("./types").Discount;
        meta: import("./types").Meta;
    }>;
    get: (args_0: import("./methods/discounts").GetDiscountParams) => Promise<{
        data: import("./types").DiscountIncludes;
        meta: import("./types").Meta;
    }>;
    update: (args_0: import("./methods/discounts").UpdateDiscountParams) => Promise<{
        data: import("./types").Discount;
        meta: import("./types").Meta;
    }>;
};
export declare const eventTypes: {
    list: () => Promise<{
        data: import("./types").EventType[];
        meta: import("./types").Meta;
    }>;
};
export declare const events: {
    list: (args_0: import("./methods/events").ListEventsParams) => Promise<{
        data: import("./types").Event[];
        meta: import("./types").PaginatedMeta;
    }>;
};
export declare const ips: {
    getAddresses: () => Promise<import("./types").IpAddressResponse>;
};
export declare const metrics: {
    monthlyRecurringRevenue: {
        getMetrics: (args_0: import("./methods/metrics/monthlyRecurringRevenue").GetMetricsMonthlyRecurringRevenueParams) => Promise<{
            data: import("./types").MetricsTimeseriesMonthlyRecurringRevenue;
            meta: import("./types").Meta;
        }>;
    };
    activeSubscribers: {
        getMetrics: (args_0: import("./methods/metrics/activeSubscribers").GetMetricsActiveSubscribersParams) => Promise<{
            data: import("./types").MetricsTimeseriesActiveSubscribers;
            meta: import("./types").Meta;
        }>;
    };
    monthlyRecurringRevenueChange: {
        getMetrics: (args_0: import("./methods/metrics/monthlyRecurringRevenueChange").GetMetricsMonthlyRecurringRevenueChangeParams) => Promise<{
            data: import("./types").MetricsTimeseriesMonthlyRecurringRevenueChange;
            meta: import("./types").Meta;
        }>;
    };
    revenue: {
        getMetrics: (args_0: import("./methods/metrics/revenue").GetMetricsRevenueParams) => Promise<{
            data: import("./types").MetricsTimeseriesRevenue;
            meta: import("./types").Meta;
        }>;
    };
    refunds: {
        getMetrics: (args_0: import("./methods/metrics/refunds").GetMetricsRefundsParams) => Promise<{
            data: import("./types").MetricsTimeseriesRefunds;
            meta: import("./types").Meta;
        }>;
    };
    chargebacks: {
        getMetrics: (args_0: import("./methods/metrics/chargebacks").GetMetricsChargebacksParams) => Promise<{
            data: import("./types").MetricsTimeseriesChargebacks;
            meta: import("./types").Meta;
        }>;
    };
    checkoutConversion: {
        getMetrics: (args_0: import("./methods/metrics/checkoutConversion").GetMetricsCheckoutConversionParams) => Promise<{
            data: import("./types").MetricsTimeseriesCheckoutConversion;
            meta: import("./types").Meta;
        }>;
    };
};
export declare const notificationSettings: {
    list: (args_0: import("./methods/notificationSettings").ListNotificationSettingsParams) => Promise<{
        data: import("./types").NotificationSetting[];
        meta: import("./types").PaginatedMeta;
    }>;
    create: (args_0: import("./types").NotificationSettingCreate) => Promise<{
        data: import("./types").NotificationSetting;
        meta: import("./types").Meta;
    }>;
    get: (args_0: import("./methods/notificationSettings").GetNotificationSettingParams) => Promise<{
        data: import("./types").NotificationSetting;
        meta: import("./types").Meta;
    }>;
    update: (args_0: import("./methods/notificationSettings").UpdateNotificationSettingParams) => Promise<{
        data: import("./types").NotificationSetting;
        meta: import("./types").Meta;
    }>;
    delete: (args_0: import("./methods/notificationSettings").DeleteNotificationSettingParams) => Promise<any>;
};
export declare const notifications: {
    list: (args_0: import("./methods/notifications").ListNotificationsParams) => Promise<{
        data: import("./types").Notification[];
        meta: import("./types").PaginatedMeta;
    }>;
    get: (args_0: import("./methods/notifications").GetNotificationParams) => Promise<{
        data: import("./types").Notification;
        meta: import("./types").Meta;
    }>;
    logs: {
        listNotification: (args_0: import("./methods/notifications").ListNotificationLogsParams) => Promise<{
            data: import("./types").NotificationLog[];
            meta: import("./types").PaginatedMeta;
        }>;
    };
    replay: {
        notification: (args_0: import("./methods/notifications").ReplayNotificationParams) => Promise<{
            data: import("./types").NotificationReplay;
            meta: import("./types").Meta;
        }>;
    };
};
export declare const prices: {
    list: (args_0: import("./methods/prices").ListPricesParams) => Promise<{
        data: import("./types").PriceIncludes[];
        meta: import("./types").PaginatedMeta;
    }>;
    create: (args_0: import("./types").PriceCreate) => Promise<{
        data: import("./types").Price;
        meta: import("./types").Meta;
    }>;
    get: (args_0: import("./methods/prices").GetPriceParams) => Promise<{
        data: import("./types").PriceWithProductCollectionIncludes;
        meta: import("./types").Meta;
    }>;
    update: (args_0: import("./methods/prices").UpdatePriceParams) => Promise<{
        data: import("./types").Price;
        meta: import("./types").Meta;
    }>;
};
export declare const pricingPreview: {
    previewPrices: (args_0: import("./types").TransactionPricingPreviewRequest) => Promise<{
        data: import("./types").TransactionPricingPreviewResponse;
        meta: import("./types").Meta;
    }>;
};
export declare const products: {
    list: (args_0: import("./methods/products").ListProductsParams) => Promise<{
        data: import("./types").ProductIncludes[];
        meta: import("./types").PaginatedMeta;
    }>;
    create: (args_0: import("./types").ProductCreate) => Promise<{
        data: import("./types").Product;
        meta: import("./types").Meta;
    }>;
    get: (args_0: import("./methods/products").GetProductParams) => Promise<{
        data: import("./types").ProductIncludes;
        meta: import("./types").Meta;
    }>;
    update: (args_0: import("./methods/products").UpdateProductParams) => Promise<{
        data: import("./types").Product;
        meta: import("./types").Meta;
    }>;
};
export declare const reports: {
    list: (args_0: import("./methods/reports").ListReportsParams) => Promise<{
        data: import("./types").Report[];
        meta: import("./types").PaginatedMeta;
    }>;
    create: (body: import("./types").ReportCreate) => Promise<{
        data: import("./types").Report;
        meta: import("./types").Meta;
    }>;
    get: (args_0: import("./methods/reports").GetReportParams) => Promise<{
        data: import("./types").Report;
        meta: import("./types").Meta;
    }>;
    downloadUrl: {
        getReportCsv: (args_0: import("./methods/reports").GetReportCsvParams) => Promise<import("./types").GetReportCsvResponse>;
    };
};
export declare const simulationTypes: {
    list: () => Promise<{
        data: import("./types").SimulationType[];
        meta: import("./types").Meta;
    }>;
};
export declare const simulations: {
    list: (args_0: import("./methods/simulations").ListSimulationsParams) => Promise<{
        data: import("./types").Simulation[];
        meta: import("./types").PaginatedMeta;
    }>;
    create: (body: import("./types").SimulationCreate) => Promise<{
        data: import("./types").Simulation;
        meta: import("./types").Meta;
    }>;
    get: (args_0: import("./methods/simulations").GetSimulationParams) => Promise<{
        data: import("./types").Simulation;
        meta: import("./types").Meta;
    }>;
    update: (args_0: import("./methods/simulations").UpdateSimulationParams) => Promise<{
        data: import("./types").Simulation;
        meta: import("./types").Meta;
    }>;
    runs: {
        listSimulation: (args_0: import("./methods/simulations").ListSimulationRunsParams) => Promise<{
            data: import("./types").SimulationRunIncludes[];
            meta: import("./types").PaginatedMeta;
        }>;
        createSimulation: (args_0: import("./methods/simulations").CreateSimulationRunParams) => Promise<{
            data: import("./types").SimulationRun;
            meta: import("./types").Meta;
        }>;
        getSimulation: (args_0: import("./methods/simulations").GetSimulationRunParams) => Promise<{
            data: import("./types").SimulationRunIncludes;
            meta: import("./types").Meta;
        }>;
        events: {
            listSimulations: (args_0: import("./methods/simulations").ListSimulationsEventsParams) => Promise<{
                data: import("./types").SimulationEvent[];
                meta: import("./types").PaginatedMeta;
            }>;
            getSimulation: (args_0: import("./methods/simulations").GetSimulationEventParams) => Promise<{
                data: import("./types").SimulationEvent;
                meta: import("./types").Meta;
            }>;
            replay: {
                simulationRunEvent: (args_0: import("./methods/simulations").ReplaySimulationRunEventParams) => Promise<{
                    data: import("./types").SimulationEvent;
                    meta: import("./types").Meta;
                }>;
            };
        };
    };
};
export declare const subscriptions: {
    list: (args_0: import("./methods/subscriptions").ListSubscriptionsParams) => Promise<{
        data: import("./types").Subscription[];
        meta: import("./types").PaginatedMeta;
    }>;
    get: (args_0: import("./methods/subscriptions").GetSubscriptionParams) => Promise<{
        data: import("./types").SubscriptionIncludes;
        meta: import("./types").Meta;
    }>;
    update: (args_0: import("./methods/subscriptions").UpdateSubscriptionParams) => Promise<{
        data: import("./types").Subscription;
        meta: import("./types").Meta;
    }>;
    history: {
        listSubscription: (args_0: import("./methods/subscriptions").ListSubscriptionHistoryParams) => Promise<{
            data: import("./types").SubscriptionHistory[];
            meta: import("./types").PaginatedMeta;
        }>;
    };
    cancel: {
        subscription: (args_0: import("./methods/subscriptions").CancelSubscriptionParams) => Promise<{
            data: import("./types").Subscription;
            meta: import("./types").Meta;
        }>;
    };
    pause: {
        subscription: (args_0: import("./methods/subscriptions").PauseSubscriptionParams) => Promise<{
            data: import("./types").Subscription;
            meta: import("./types").Meta;
        }>;
    };
    resume: {
        subscription: (args_0: import("./methods/subscriptions").ResumeSubscriptionParams) => Promise<{
            data: import("./types").Subscription;
            meta: import("./types").Meta;
        }>;
    };
    activate: {
        subscription: (args_0: import("./methods/subscriptions").ActivateSubscriptionParams) => Promise<{
            data: import("./types").Subscription;
            meta: import("./types").Meta;
        }>;
    };
    updatePaymentMethodTransaction: {
        getSubscription: (args_0: import("./methods/subscriptions").GetSubscriptionUpdatePaymentMethodTransactionParams) => Promise<{
            data: import("./types").SubscriptionTransactionIncludes;
            meta: import("./types").Meta;
        }>;
    };
    preview: {
        subscriptionUpdate: (args_0: import("./methods/subscriptions").PreviewSubscriptionUpdateParams) => Promise<{
            data: import("./types").SubscriptionPreview;
            meta: import("./types").Meta;
        }>;
    };
    charge: {
        createSubscription: (args_0: import("./methods/subscriptions").CreateSubscriptionChargeParams) => Promise<{
            data: import("./types").Subscription;
            meta: import("./types").Meta;
        }>;
        preview: {
            subscriptionCharge: (args_0: import("./methods/subscriptions").PreviewSubscriptionChargeParams) => Promise<{
                data: import("./types").SubscriptionPreview;
                meta: import("./types").Meta;
            }>;
        };
    };
};
export declare const transactions: {
    list: (args_0: import("./methods/transactions").ListTransactionsParams) => Promise<{
        data: import("./types").TransactionIncludes[];
        meta: import("./types").PaginatedMeta;
    }>;
    create: (args_0: import("./methods/transactions").CreateTransactionParams) => Promise<{
        data: import("./types").TransactionIncludes;
        meta: import("./types").Meta;
    }>;
    get: (args_0: import("./methods/transactions").GetTransactionParams) => Promise<{
        data: import("./types").TransactionIncludes;
        meta: import("./types").Meta;
    }>;
    update: (args_0: import("./methods/transactions").UpdateTransactionParams) => Promise<{
        data: import("./types").TransactionIncludes;
        meta: import("./types").Meta;
    }>;
    preview: {
        transactionCreate: (body: import("./types").TransactionPreviewCreate) => Promise<{
            data: import("./types").TransactionPreview;
            meta: import("./types").Meta;
        }>;
    };
    revise: {
        transaction: (args_0: import("./methods/transactions").ReviseTransactionParams) => Promise<{
            data: import("./types").Transaction;
            meta: import("./types").Meta;
        }>;
    };
    invoice: {
        getTransaction: (args_0: import("./methods/transactions").GetTransactionInvoiceParams) => Promise<import("./types").GetInvoicePdfResponse>;
    };
};

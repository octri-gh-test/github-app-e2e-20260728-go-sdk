import type { WireSchema } from "./client";

export const wireSchemasPart6: Record<string, WireSchema> = {
  UpdateSummary: {
    credit: { wire: "credit", type: "Money" },
    charge: { wire: "charge", type: "Money" },
    result: { wire: "result", type: "UpdateSummaryResult" },
  },
  SubscriptionChargeCreateWithPriceModel: {
    quantity: { wire: "quantity" },
    price: { wire: "price", type: "SubscriptionChargeCreateWithPriceInternalPriceModel" },
  },
  SubscriptionChargeCreateWithPriceAndProductModel: {
    quantity: { wire: "quantity" },
    price: { wire: "price", type: "SubscriptionChargeCreateWithPriceAndProductPrice" },
  },
  TransactionItemCreateWithPrice: {
    quantity: { wire: "quantity" },
    proration: { wire: "proration", type: "TransactionItemProration" },
    price: { wire: "price", type: "TransactionPriceCreateWithProductId" },
  },
  TransactionItemCreateWithPriceAndProduct: {
    quantity: { wire: "quantity" },
    proration: { wire: "proration", type: "TransactionItemProration" },
    price: { wire: "price", type: "TransactionPriceCreateWithProduct" },
  },
  TransactionRevise: {
    customer: { wire: "customer" },
    business: { wire: "business", type: "TransactionReviseBusiness" },
    address: { wire: "address", type: "TransactionReviseAddress" },
  },
  GetInvoicePdfResponse: {
    meta: { wire: "meta", type: "Meta" },
    data: { wire: "data" },
  },
};

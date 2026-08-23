import type { RuntimeSchema } from "./models-schema-types";

const parseRuntimeSchema = (source: string): RuntimeSchema => JSON.parse(source) as RuntimeSchema;

export const modelSchemasPart004: readonly (readonly [string, RuntimeSchema])[] = [
  [
    "SubscriptionChargeCreateWithPriceAndProductModel",
    parseRuntimeSchema(
      '{"type":"object","required":["quantity","price"],"properties":{"quantity":{"type":"integer","minimum":1},"price":{"allOf":[{"ref":"SubscriptionChargeCreateWithPriceAndProductPrice"}]}}}',
    ),
  ],

  [
    "SubscriptionCharge",
    parseRuntimeSchema(
      '{"type":"object","required":["effectiveFrom","items"],"properties":{"effectiveFrom":{"allOf":[{"ref":"EffectiveFrom"}]},"items":{"type":"array","minItems":1,"maxItems":100,"items":{"ref":"SubscriptionChargeItems"}},"onPaymentFailure":{"allOf":[{"ref":"SubscriptionOnPaymentFailure"}]}}}',
    ),
  ],

  [
    "TransactionIncludes",
    parseRuntimeSchema(
      '{"type":"object","required":["id","status","customerId","addressId","businessId","customData","currencyCode","origin","subscriptionId","invoiceId","invoiceNumber","collectionMode","discountId","billingDetails","billingPeriod","items","details","payments","checkout","createdAt","updatedAt","billedAt","revisedAt"],"properties":{"id":{"allOf":[{"ref":"TransactionId"}]},"status":{"ref":"TransactionStatus"},"customerId":{"ref":"CustomerId"},"addressId":{"ref":"AddressId"},"businessId":{"ref":"BusinessId"},"customData":{"ref":"CustomData"},"currencyCode":{"allOf":[{"ref":"CurrencyCode"}]},"origin":{"allOf":[{"ref":"TransactionOrigin"}]},"subscriptionId":{"ref":"SubscriptionId"},"invoiceId":{"type":"string","nullable":true,"pattern":"^inv_[a-z\\\\d]{26}$"},"invoiceNumber":{"ref":"DocumentNumber"},"collectionMode":{"allOf":[{"ref":"CollectionMode"}]},"discountId":{"ref":"DiscountId"},"billingDetails":{"ref":"BillingDetails"},"billingPeriod":{"ref":"TimePeriod"},"items":{"type":"array","minItems":1,"maxItems":100,"items":{"ref":"TransactionItem"}},"details":{"allOf":[{"ref":"TransactionDetails"}]},"payments":{"type":"array","items":{"ref":"TransactionPaymentAttempt"}},"checkout":{"ref":"TransactionCheckout"},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]},"billedAt":{"ref":"Timestamp"},"revisedAt":{"ref":"Timestamp"},"address":{"allOf":[{"ref":"Address"}]},"adjustments":{"type":"array","items":{"ref":"Adjustment"}},"adjustmentsTotals":{"allOf":[{"ref":"TransactionAdjustmentsTotalsInclude"}]},"business":{"allOf":[{"ref":"Business"}]},"customer":{"allOf":[{"ref":"Customer"}]},"discount":{"allOf":[{"ref":"Discount"}]},"availablePaymentMethods":{"type":"array","items":{"ref":"PaymentMethodType"}}}}',
    ),
  ],

  [
    "DiscountCustom",
    parseRuntimeSchema(
      '{"type":"object","required":["description","type","amount"],"properties":{"description":{"type":"string","minLength":1,"maxLength":500},"type":{"allOf":[{"ref":"DiscountType"}]},"amount":{"type":"string"},"recur":{"type":"boolean"},"maximumRecurringIntervals":{"type":"integer","nullable":true,"minimum":1},"customData":{"ref":"CustomData"},"restrictTo":{"type":"array","nullable":true,"items":{"type":"string"}}}}',
    ),
  ],

  [
    "TransactionItemCreateWithPriceId",
    parseRuntimeSchema(
      '{"type":"object","required":["quantity","priceId"],"properties":{"quantity":{"type":"integer","minimum":1},"proration":{"ref":"TransactionItemProration"},"priceId":{"allOf":[{"ref":"PriceId"}]}}}',
    ),
  ],

  [
    "TransactionItemCreateWithPrice",
    parseRuntimeSchema(
      '{"type":"object","required":["quantity","price"],"properties":{"quantity":{"type":"integer","minimum":1},"proration":{"ref":"TransactionItemProration"},"price":{"allOf":[{"ref":"TransactionPriceCreateWithProductId"}]}}}',
    ),
  ],

  [
    "TransactionItemCreateWithPriceAndProduct",
    parseRuntimeSchema(
      '{"type":"object","required":["quantity","price"],"properties":{"quantity":{"type":"integer","minimum":1},"proration":{"ref":"TransactionItemProration"},"price":{"allOf":[{"ref":"TransactionPriceCreateWithProduct"}]}}}',
    ),
  ],

  [
    "TransactionCheckoutCreate",
    parseRuntimeSchema(
      '{"type":"object","properties":{"url":{"type":"string","nullable":true,"minLength":1,"maxLength":2048}}}',
    ),
  ],

  [
    "TransactionCreate",
    parseRuntimeSchema(
      '{"type":"object","required":["items"],"properties":{"id":{"allOf":[{"ref":"TransactionId"}]},"status":{"allOf":[{"ref":"TransactionStatusCreate"}]},"customerId":{"ref":"CustomerId"},"addressId":{"ref":"AddressId"},"businessId":{"ref":"BusinessId"},"customData":{"ref":"CustomData"},"currencyCode":{"ref":"CurrencyCode"},"origin":{"allOf":[{"ref":"TransactionOrigin"}]},"subscriptionId":{"ref":"SubscriptionId"},"invoiceId":{"type":"string","nullable":true,"pattern":"^inv_[a-z\\\\d]{26}$"},"invoiceNumber":{"type":"string","nullable":true},"collectionMode":{"allOf":[{"ref":"CollectionMode"}]},"discountId":{"ref":"DiscountId"},"discount":{"ref":"DiscountCustom"},"billingDetails":{"ref":"BillingDetailsCreate"},"billingPeriod":{"ref":"TimePeriod"},"items":{"type":"array","minItems":1,"maxItems":100,"items":{"ref":"TransactionItemCreate"}},"details":{"allOf":[{"ref":"TransactionDetails"}]},"payments":{"type":"array","items":{"ref":"TransactionPaymentAttempt"}},"checkout":{"ref":"TransactionCheckoutCreate"},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]},"billedAt":{"ref":"Timestamp"}}}',
    ),
  ],

  [
    "UpdateTransaction",
    parseRuntimeSchema(
      '{"type":"object","properties":{"id":{"allOf":[{"ref":"TransactionId"}]},"status":{"allOf":[{"ref":"TransactionStatus"}]},"customerId":{"ref":"CustomerId"},"addressId":{"ref":"AddressId"},"businessId":{"ref":"BusinessId"},"customData":{"ref":"CustomData"},"currencyCode":{"ref":"CurrencyCode"},"origin":{"ref":"TransactionOrigin"},"subscriptionId":{"ref":"SubscriptionId"},"invoiceId":{"type":"string","nullable":true,"pattern":"^inv_[a-z\\\\d]{26}$"},"invoiceNumber":{"type":"string","nullable":true},"collectionMode":{"allOf":[{"ref":"CollectionMode"}]},"discountId":{"ref":"DiscountId"},"discount":{"ref":"DiscountCustom"},"billingDetails":{"ref":"BillingDetailsUpdate"},"billingPeriod":{"ref":"TimePeriod"},"items":{"type":"array","minItems":1,"maxItems":100,"items":{"ref":"TransactionItemUpdate"}},"details":{"allOf":[{"ref":"TransactionDetails"}]},"payments":{"type":"array","items":{"ref":"TransactionPaymentAttempt"}},"checkout":{"ref":"TransactionCheckoutCreate"},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]},"billedAt":{"ref":"Timestamp"}}}',
    ),
  ],

  [
    "PricePreview",
    parseRuntimeSchema(
      '{"type":"object","required":["id","productId","description","type","name","billingCycle","trialPeriod","taxMode","unitPrice","unitPriceOverrides","quantity","status","customData","importMeta","createdAt","updatedAt"],"properties":{"id":{"ref":"PriceId"},"productId":{"ref":"ProductId"},"description":{"type":"string","minLength":2,"maxLength":500},"type":{"allOf":[{"ref":"CatalogType"}]},"name":{"ref":"PriceName"},"billingCycle":{"ref":"Duration2"},"trialPeriod":{"ref":"Duration2"},"taxMode":{"allOf":[{"ref":"TaxMode"}]},"unitPrice":{"allOf":[{"ref":"Money"}]},"unitPriceOverrides":{"type":"array","maxItems":250,"items":{"ref":"UnitPriceOverride"}},"quantity":{"allOf":[{"ref":"PriceQuantity"}]},"status":{"allOf":[{"ref":"Status"}]},"customData":{"ref":"CustomData"},"importMeta":{"ref":"ImportMeta"},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]}}}',
    ),
  ],

  [
    "TransactionPreviewItem",
    parseRuntimeSchema(
      '{"type":"object","required":["quantity","includeInTotals","proration","price"],"properties":{"quantity":{"type":"integer"},"includeInTotals":{"type":"boolean"},"proration":{"ref":"TransactionItemProration"},"price":{"allOf":[{"ref":"PricePreview"}]}}}',
    ),
  ],

  [
    "TransactionPreview",
    parseRuntimeSchema(
      '{"type":"object","required":["customerId","addressId","businessId","currencyCode","discountId","customerIpAddress","address","ignoreTrials","items","details","availablePaymentMethods"],"properties":{"customerId":{"ref":"CustomerId"},"addressId":{"ref":"AddressId"},"businessId":{"ref":"BusinessId"},"currencyCode":{"allOf":[{"ref":"CurrencyCode"}]},"discountId":{"ref":"DiscountId"},"customerIpAddress":{"type":"string","nullable":true},"address":{"ref":"AddressPreview"},"ignoreTrials":{"type":"boolean"},"items":{"type":"array","minItems":1,"maxItems":100,"items":{"ref":"TransactionPreviewItem"}},"details":{"allOf":[{"ref":"TransactionPreviewDetails"}]},"availablePaymentMethods":{"type":"array","items":{"ref":"PaymentMethodType"}}}}',
    ),
  ],

  [
    "TransactionPreviewItemWithPriceIdRequest",
    parseRuntimeSchema(
      '{"type":"object","required":["quantity","priceId"],"properties":{"quantity":{"type":"integer"},"includeInTotals":{"type":"boolean"},"proration":{"ref":"TransactionItemProration"},"priceId":{"allOf":[{"ref":"PriceId"}]}}}',
    ),
  ],

  [
    "TransactionPreviewItemWithPriceRequest",
    parseRuntimeSchema(
      '{"type":"object","required":["quantity","price"],"properties":{"quantity":{"type":"integer"},"includeInTotals":{"type":"boolean"},"proration":{"ref":"TransactionItemProration"},"price":{"allOf":[{"ref":"TransactionPriceCreateWithProductId"}]}}}',
    ),
  ],

  [
    "TransactionPreviewItemWithPriceAndProductRequest",
    parseRuntimeSchema(
      '{"type":"object","required":["quantity","price"],"properties":{"quantity":{"type":"integer"},"includeInTotals":{"type":"boolean"},"proration":{"ref":"TransactionItemProration"},"price":{"allOf":[{"ref":"TransactionPriceCreateWithProduct"}]}}}',
    ),
  ],

  [
    "TransactionPreviewCreateWithoutAddress",
    parseRuntimeSchema(
      '{"type":"object","required":["items"],"properties":{"customerId":{"ref":"CustomerId"},"currencyCode":{"ref":"CurrencyCode"},"discountId":{"ref":"DiscountId"},"discount":{"ref":"DiscountCustom"},"ignoreTrials":{"type":"boolean"},"items":{"type":"array","items":{"ref":"TransactionPreviewCreateItems"}}}}',
    ),
  ],

  [
    "TransactionPreviewCreateAddress",
    parseRuntimeSchema(
      '{"type":"object","required":["items","address"],"properties":{"customerId":{"ref":"CustomerId"},"currencyCode":{"ref":"CurrencyCode"},"discountId":{"ref":"DiscountId"},"discount":{"ref":"DiscountCustom"},"ignoreTrials":{"type":"boolean"},"items":{"type":"array","items":{"ref":"TransactionPreviewCreateItems"}},"address":{"allOf":[{"ref":"AddressPreviewCreate"}]}}}',
    ),
  ],

  [
    "TransactionPreviewCreateIpAddress",
    parseRuntimeSchema(
      '{"type":"object","required":["items","customerIpAddress"],"properties":{"customerId":{"ref":"CustomerId"},"currencyCode":{"ref":"CurrencyCode"},"discountId":{"ref":"DiscountId"},"discount":{"ref":"DiscountCustom"},"ignoreTrials":{"type":"boolean"},"items":{"type":"array","items":{"ref":"TransactionPreviewCreateItems"}},"customerIpAddress":{"type":"string"}}}',
    ),
  ],

  [
    "TransactionPreviewCreatePaddleIds",
    parseRuntimeSchema(
      '{"type":"object","required":["items","customerId","addressId"],"properties":{"currencyCode":{"ref":"CurrencyCode"},"discountId":{"ref":"DiscountId"},"discount":{"ref":"DiscountCustom"},"ignoreTrials":{"type":"boolean"},"items":{"type":"array","items":{"ref":"TransactionPreviewCreateItems"}},"customerId":{"allOf":[{"ref":"CustomerId"}]},"addressId":{"allOf":[{"ref":"AddressId"}]},"businessId":{"ref":"BusinessId"}}}',
    ),
  ],

  [
    "TransactionReviseBusiness",
    parseRuntimeSchema(
      '{"type":"object","properties":{"name":{"allOf":[{"ref":"Name"}]},"taxIdentifier":{"type":"string","maxLength":1024}}}',
    ),
  ],

  [
    "TransactionReviseAddress",
    parseRuntimeSchema(
      '{"type":"object","properties":{"firstLine":{"type":"string","maxLength":1024},"secondLine":{"type":"string","nullable":true,"maxLength":1024},"city":{"type":"string","maxLength":200},"region":{"type":"string","maxLength":200}}}',
    ),
  ],

  [
    "GetInvoicePdf",
    parseRuntimeSchema(
      '{"type":"object","required":["url"],"properties":{"url":{"type":"string"}}}',
    ),
  ],

  [
    "GetInvoicePdfResponse",
    parseRuntimeSchema(
      '{"type":"object","required":["meta","data"],"properties":{"meta":{"ref":"Meta"},"data":{"ref":"GetInvoicePdf"}}}',
    ),
  ],

  [
    "Duration2",
    parseRuntimeSchema(
      '{"type":"object","required":["interval","frequency"],"properties":{"interval":{"allOf":[{"ref":"DurationInterval"}]},"frequency":{"type":"integer","minimum":1}}}',
    ),
  ],
];

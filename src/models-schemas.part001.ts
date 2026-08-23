import type { RuntimeSchema } from "./models-schema-types";

const parseRuntimeSchema = (source: string): RuntimeSchema => JSON.parse(source) as RuntimeSchema;

export const modelSchemasPart001: readonly (readonly [string, RuntimeSchema])[] = [
  ["CreatedAt", parseRuntimeSchema('{"type":"string","format":"date-time"}')],

  ["UpdatedAt", parseRuntimeSchema('{"type":"string","format":"date-time"}')],

  [
    "Meta",
    parseRuntimeSchema(
      '{"type":"object","required":["requestId"],"properties":{"requestId":{"type":"string"}}}',
    ),
  ],

  [
    "ErrorItem",
    parseRuntimeSchema(
      '{"type":"object","required":["field","message"],"properties":{"field":{"type":"string"},"message":{"type":"string"}}}',
    ),
  ],

  [
    "ApiError",
    parseRuntimeSchema(
      '{"type":"object","required":["type","code","detail","documentationUrl"],"properties":{"type":{"allOf":[{"ref":"ErrorResponseType"}]},"code":{"type":"string"},"detail":{"type":"string"},"documentationUrl":{"type":"string","format":"uri"},"errors":{"type":"array","items":{"ref":"ErrorItem"}}}}',
    ),
  ],

  [
    "ErrorResponse",
    parseRuntimeSchema(
      '{"type":"object","required":["error","meta"],"properties":{"error":{"allOf":[{"ref":"ApiError"}]},"meta":{"ref":"Meta"}}}',
    ),
  ],

  ["Name", parseRuntimeSchema('{"type":"string","maxLength":1024}')],

  ["Email", parseRuntimeSchema('{"type":"string","minLength":1,"maxLength":320,"format":"email"}')],

  ["AddressId", parseRuntimeSchema('{"type":"string","pattern":"^add_[a-z\\\\d]{26}$"}')],

  ["ExternalId", parseRuntimeSchema('{"type":"string","minLength":1,"maxLength":200}')],

  [
    "ImportMeta",
    parseRuntimeSchema(
      '{"type":"object","required":["importedFrom"],"properties":{"externalId":{"ref":"ExternalId"},"importedFrom":{"type":"string","minLength":1,"maxLength":200}}}',
    ),
  ],

  [
    "AddressCreate",
    parseRuntimeSchema(
      '{"type":"object","required":["countryCode"],"properties":{"id":{"allOf":[{"ref":"AddressId"}]},"description":{"type":"string","nullable":true,"maxLength":1024},"firstLine":{"type":"string","nullable":true,"maxLength":1024},"secondLine":{"type":"string","nullable":true,"maxLength":1024},"city":{"type":"string","nullable":true,"maxLength":200},"postalCode":{"type":"string","nullable":true,"maxLength":200},"region":{"type":"string","nullable":true,"maxLength":200},"countryCode":{"allOf":[{"ref":"CountryCode"}]},"customData":{"ref":"CustomData"},"importMeta":{"ref":"ImportMeta"}}}',
    ),
  ],

  ["CustomerId", parseRuntimeSchema('{"type":"string","pattern":"^ctm_[a-z\\\\d]{26}$"}')],

  ["AddressDescription", parseRuntimeSchema('{"type":"string","maxLength":1024}')],

  ["AddressFirstLine", parseRuntimeSchema('{"type":"string","maxLength":1024}')],

  ["AddressSecondLine", parseRuntimeSchema('{"type":"string","maxLength":1024}')],

  ["AddressCity", parseRuntimeSchema('{"type":"string","maxLength":200}')],

  ["AddressPostalCode", parseRuntimeSchema('{"type":"string","maxLength":200}')],

  ["AddressRegion", parseRuntimeSchema('{"type":"string","maxLength":200}')],

  [
    "Address",
    parseRuntimeSchema(
      '{"type":"object","required":["id","customerId","description","firstLine","secondLine","city","postalCode","region","countryCode","customData","status","createdAt","updatedAt","importMeta"],"properties":{"id":{"allOf":[{"ref":"AddressId"}]},"customerId":{"allOf":[{"ref":"CustomerId"}]},"description":{"ref":"AddressDescription"},"firstLine":{"ref":"AddressFirstLine"},"secondLine":{"ref":"AddressSecondLine"},"city":{"ref":"AddressCity"},"postalCode":{"ref":"AddressPostalCode"},"region":{"ref":"AddressRegion"},"countryCode":{"allOf":[{"ref":"CountryCode"}]},"customData":{"ref":"CustomData"},"status":{"allOf":[{"ref":"Status"}]},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]},"importMeta":{"ref":"ImportMeta"}}}',
    ),
  ],

  [
    "Pagination",
    parseRuntimeSchema(
      '{"type":"object","required":["perPage","next","hasMore"],"properties":{"perPage":{"type":"integer"},"next":{"type":"string","format":"uri"},"hasMore":{"type":"boolean"},"estimatedTotal":{"type":"integer"}}}',
    ),
  ],

  [
    "PaginatedMeta",
    parseRuntimeSchema(
      '{"type":"object","required":["requestId","pagination"],"properties":{"requestId":{"type":"string"},"pagination":{"ref":"Pagination"}}}',
    ),
  ],

  [
    "AddressUpdate",
    parseRuntimeSchema(
      '{"type":"object","properties":{"description":{"type":"string","nullable":true,"maxLength":1024},"firstLine":{"type":"string","nullable":true,"maxLength":1024},"secondLine":{"type":"string","nullable":true,"maxLength":1024},"city":{"type":"string","nullable":true,"maxLength":200},"postalCode":{"type":"string","nullable":true,"maxLength":200},"region":{"type":"string","nullable":true,"maxLength":200},"countryCode":{"allOf":[{"ref":"CountryCode"}]},"customData":{"ref":"CustomData"},"status":{"ref":"Status"}}}',
    ),
  ],

  ["AdjustmentId", parseRuntimeSchema('{"type":"string","pattern":"^adj_[a-z\\\\d]{26}$"}')],

  ["TransactionId", parseRuntimeSchema('{"type":"string","pattern":"^txn_[a-z\\\\d]{26}$"}')],

  ["SubscriptionId", parseRuntimeSchema('{"type":"string","pattern":"^sub_[a-z\\\\d]{26}$"}')],

  ["AdjustmentItemId", parseRuntimeSchema('{"type":"string","pattern":"^adjitm_[a-z\\\\d]{26}$"}')],

  [
    "TransactionItemId",
    parseRuntimeSchema('{"type":"string","pattern":"^txnitm_[a-z\\\\d]{26}$"}'),
  ],

  ["Timestamp", parseRuntimeSchema('{"type":"string","format":"date-time"}')],

  [
    "TimePeriod",
    parseRuntimeSchema(
      '{"type":"object","required":["startsAt","endsAt"],"properties":{"startsAt":{"format":"date-time","allOf":[{"ref":"Timestamp"}]},"endsAt":{"format":"date-time","allOf":[{"ref":"Timestamp"}]}}}',
    ),
  ],

  [
    "TransactionItemProration",
    parseRuntimeSchema(
      '{"type":"object","required":["rate","billingPeriod"],"properties":{"rate":{"type":"string"},"billingPeriod":{"allOf":[{"ref":"TimePeriod"}]}}}',
    ),
  ],

  [
    "AdjustmentItemTotals",
    parseRuntimeSchema(
      '{"type":"object","required":["subtotal","tax","total"],"properties":{"subtotal":{"type":"string"},"tax":{"type":"string"},"total":{"type":"string"}}}',
    ),
  ],

  [
    "AdjustmentTotals",
    parseRuntimeSchema(
      '{"type":"object","required":["subtotal","tax","total","fee","earnings","currencyCode"],"properties":{"subtotal":{"type":"string"},"tax":{"type":"string"},"total":{"type":"string"},"fee":{"type":"string"},"retainedFee":{"type":"string"},"earnings":{"type":"string"},"currencyCode":{"allOf":[{"ref":"CurrencyCode"}]}}}',
    ),
  ],

  [
    "AdjustmentPayoutTotalsChargebackFeeOriginal",
    parseRuntimeSchema(
      '{"type":"object","required":["amount","currencyCode"],"properties":{"amount":{"type":"string"},"currencyCode":{"allOf":[{"ref":"CurrencyCodeChargeback"}]}}}',
    ),
  ],

  [
    "AdjustmentPayoutTotalsChargebackFee",
    parseRuntimeSchema(
      '{"type":"object","required":["amount","original"],"properties":{"amount":{"type":"string"},"original":{"ref":"AdjustmentPayoutTotalsChargebackFeeOriginal"}}}',
    ),
  ],

  [
    "AdjustmentPayoutTotals",
    parseRuntimeSchema(
      '{"type":"object","required":["subtotal","tax","total","fee","retainedFee","earnings","currencyCode"],"properties":{"subtotal":{"type":"string"},"tax":{"type":"string"},"total":{"type":"string"},"fee":{"type":"string"},"retainedFee":{"type":"string"},"chargebackFee":{"allOf":[{"ref":"AdjustmentPayoutTotalsChargebackFee"}]},"earnings":{"type":"string"},"currencyCode":{"allOf":[{"ref":"CurrencyCodePayout"}]}}}',
    ),
  ],

  [
    "AdjustmentTaxRatesUsedItemTotals",
    parseRuntimeSchema(
      '{"type":"object","required":["subtotal","tax","total"],"properties":{"subtotal":{"type":"string"},"tax":{"type":"string"},"total":{"type":"string"}}}',
    ),
  ],

  [
    "AdjustmentTaxRatesUsed",
    parseRuntimeSchema(
      '{"type":"object","required":["taxRate","totals"],"properties":{"taxRate":{"type":"string"},"totals":{"allOf":[{"ref":"AdjustmentTaxRatesUsedItemTotals"}]}}}',
    ),
  ],

  [
    "Adjustment",
    parseRuntimeSchema(
      '{"type":"object","required":["id","action","type","transactionId","subscriptionId","customerId","reason","currencyCode","status","items","totals","payoutTotals","taxRatesUsed","createdAt","updatedAt"],"properties":{"id":{"allOf":[{"ref":"AdjustmentId"}]},"action":{"ref":"AdjustmentAction"},"type":{"allOf":[{"ref":"AdjustmentType"}]},"transactionId":{"allOf":[{"ref":"TransactionId"}]},"subscriptionId":{"ref":"SubscriptionId"},"customerId":{"allOf":[{"ref":"CustomerId"}]},"reason":{"type":"string"},"creditAppliedToBalance":{"type":"boolean","nullable":true},"currencyCode":{"allOf":[{"ref":"CurrencyCode"}]},"status":{"allOf":[{"ref":"AdjustmentStatus"}]},"items":{"type":"array","minItems":1,"maxItems":100,"items":{"type":"object","required":["id","itemId","type","amount","proration","totals"],"properties":{"id":{"allOf":[{"ref":"AdjustmentItemId"}]},"itemId":{"allOf":[{"ref":"TransactionItemId"}]},"type":{"allOf":[{"ref":"AdjustmentItemType"}]},"amount":{"type":"string","nullable":true},"proration":{"ref":"TransactionItemProration"},"totals":{"allOf":[{"ref":"AdjustmentItemTotals"}]}}}},"totals":{"allOf":[{"ref":"AdjustmentTotals"}]},"payoutTotals":{"ref":"AdjustmentPayoutTotals"},"taxRatesUsed":{"type":"array","items":{"ref":"AdjustmentTaxRatesUsed"}},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]}}}',
    ),
  ],

  [
    "AdjustmentItem",
    parseRuntimeSchema(
      '{"type":"object","required":["itemId","type","amount","proration","totals"],"properties":{"itemId":{"allOf":[{"ref":"TransactionItemId"}]},"type":{"allOf":[{"ref":"AdjustmentItemType"}]},"amount":{"type":"string","nullable":true},"proration":{"ref":"TransactionItemProration"},"totals":{"allOf":[{"ref":"AdjustmentItemTotals"}]}}}',
    ),
  ],

  [
    "AdjustmentItemCreate",
    parseRuntimeSchema(
      '{"type":"object","required":["itemId","type"],"properties":{"itemId":{"allOf":[{"ref":"TransactionItemId"}]},"type":{"allOf":[{"ref":"AdjustmentItemType"}]},"amount":{"type":"string","nullable":true}}}',
    ),
  ],

  [
    "AdjustmentCreate",
    parseRuntimeSchema(
      '{"type":"object","required":["action","transactionId","reason"],"properties":{"action":{"ref":"AdjustmentAction"},"type":{"allOf":[{"ref":"AdjustmentType"}]},"taxMode":{"allOf":[{"ref":"AdjustmentTaxMode"}]},"transactionId":{"allOf":[{"ref":"TransactionId"}]},"reason":{"type":"string","pattern":".*\\\\S.*"},"items":{"type":"array","nullable":true,"minItems":1,"maxItems":100,"items":{"ref":"AdjustmentItemCreate"}}}}',
    ),
  ],

  [
    "AdjustmentCreditNotePdf",
    parseRuntimeSchema(
      '{"type":"object","required":["url"],"properties":{"url":{"type":"string"}}}',
    ),
  ],

  ["ImageUrl", parseRuntimeSchema('{"type":"string","minLength":1,"format":"uri"}')],

  ["BusinessId", parseRuntimeSchema('{"type":"string","pattern":"^biz_[a-z\\\\d]{26}$"}')],

  [
    "ContactsCreate",
    parseRuntimeSchema(
      '{"type":"object","required":["email"],"properties":{"name":{"allOf":[{"ref":"Name"}]},"email":{"allOf":[{"ref":"Email"}]}}}',
    ),
  ],

  [
    "BusinessCreate",
    parseRuntimeSchema(
      '{"type":"object","required":["name"],"properties":{"id":{"allOf":[{"ref":"BusinessId"}]},"name":{"minLength":1,"allOf":[{"ref":"Name"}]},"companyNumber":{"type":"string","nullable":true,"maxLength":1024},"taxIdentifier":{"type":"string","nullable":true,"maxLength":1024},"contacts":{"type":"array","nullable":true,"maxItems":100,"items":{"ref":"ContactsCreate"}},"customData":{"ref":"CustomData"},"importMeta":{"ref":"ImportMeta"}}}',
    ),
  ],

  [
    "BusinessContactsItem",
    parseRuntimeSchema(
      '{"type":"object","required":["name","email"],"properties":{"name":{"allOf":[{"ref":"Name"}]},"email":{"allOf":[{"ref":"Email"}]}}}',
    ),
  ],

  [
    "Business",
    parseRuntimeSchema(
      '{"type":"object","required":["id","customerId","name","companyNumber","taxIdentifier","status","contacts","createdAt","updatedAt","customData","importMeta"],"properties":{"id":{"allOf":[{"ref":"BusinessId"}]},"customerId":{"allOf":[{"ref":"CustomerId"}]},"name":{"minLength":1,"allOf":[{"ref":"Name"}]},"companyNumber":{"type":"string","nullable":true,"maxLength":1024},"taxIdentifier":{"type":"string","nullable":true,"maxLength":1024},"status":{"allOf":[{"ref":"Status"}]},"contacts":{"type":"array","maxItems":100,"items":{"ref":"BusinessContactsItem"}},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]},"customData":{"ref":"CustomData"},"importMeta":{"ref":"ImportMeta"}}}',
    ),
  ],

  [
    "BusinessUpdate",
    parseRuntimeSchema(
      '{"type":"object","properties":{"name":{"minLength":1,"allOf":[{"ref":"Name"}]},"companyNumber":{"type":"string","nullable":true,"maxLength":1024},"taxIdentifier":{"type":"string","nullable":true,"maxLength":1024},"status":{"ref":"Status"},"contacts":{"type":"array","nullable":true,"maxItems":100,"items":{"ref":"ContactsCreate"}},"customData":{"ref":"CustomData"}}}',
    ),
  ],

  ["CheckoutDomainId", parseRuntimeSchema('{"type":"string","pattern":"^chedom_[a-z\\\\d]{26}$"}')],

  [
    "CheckoutDomainApplePayVerification",
    parseRuntimeSchema(
      '{"type":"object","required":["status"],"properties":{"status":{"ref":"CheckoutDomainPaymentMethodVerificationStatus"}}}',
    ),
  ],

  [
    "CheckoutDomainPaymentMethodVerification",
    parseRuntimeSchema(
      '{"type":"object","required":["applePay"],"properties":{"applePay":{"ref":"CheckoutDomainApplePayVerification"}}}',
    ),
  ],

  [
    "CheckoutDomain",
    parseRuntimeSchema(
      '{"type":"object","required":["id","domain","status","paymentMethodVerification","createdAt","updatedAt"],"properties":{"id":{"allOf":[{"ref":"CheckoutDomainId"}]},"domain":{"ref":"CheckoutDomainHost"},"status":{"allOf":[{"ref":"CheckoutDomainApprovalStatus"}]},"paymentMethodVerification":{"allOf":[{"ref":"CheckoutDomainPaymentMethodVerification"}]},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]}}}',
    ),
  ],

  [
    "CheckoutDomainVerifyPaymentMethod",
    parseRuntimeSchema(
      '{"type":"object","required":["paymentMethod"],"properties":{"paymentMethod":{"ref":"CheckoutDomainPaymentMethod"}}}',
    ),
  ],

  ["ClientTokenId", parseRuntimeSchema('{"type":"string","pattern":"^ctkn_[a-z\\\\d]{26}$"}')],

  ["ClientTokenName", parseRuntimeSchema('{"type":"string","minLength":1,"maxLength":150}')],

  ["ClientTokenDescription", parseRuntimeSchema('{"type":"string","minLength":1,"maxLength":500}')],

  [
    "ClientToken",
    parseRuntimeSchema(
      '{"type":"object","required":["id","token","name","description","status","revokedAt","createdAt","updatedAt"],"properties":{"id":{"allOf":[{"ref":"ClientTokenId"}]},"token":{"allOf":[{"ref":"ClientTokenToken"}]},"name":{"ref":"ClientTokenName"},"description":{"ref":"ClientTokenDescription"},"status":{"allOf":[{"ref":"ClientTokenStatus"}]},"revokedAt":{"ref":"Timestamp"},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]}}}',
    ),
  ],

  [
    "ClientTokenCreate",
    parseRuntimeSchema(
      '{"type":"object","required":["name"],"properties":{"name":{"ref":"ClientTokenName"},"description":{"ref":"ClientTokenDescription"}}}',
    ),
  ],

  [
    "ClientTokenUpdate",
    parseRuntimeSchema(
      '{"type":"object","required":["status"],"properties":{"status":{"allOf":[{"ref":"ClientTokenStatus"}]}}}',
    ),
  ],

  ["EventId", parseRuntimeSchema('{"type":"string","pattern":"^evt_[a-z\\\\d]{26}$"}')],

  ["DiscountId", parseRuntimeSchema('{"type":"string","pattern":"^dsc_[a-z\\\\d]{26}$"}')],

  [
    "DiscountCode",
    parseRuntimeSchema(
      '{"type":"string","minLength":1,"maxLength":32,"pattern":"^[a-zA-Z0-9]{1,32}$"}',
    ),
  ],

  [
    "BillingDetails",
    parseRuntimeSchema(
      '{"type":"object","required":["enableCheckout","purchaseOrderNumber","additionalInformation","paymentTerms"],"properties":{"enableCheckout":{"type":"boolean"},"purchaseOrderNumber":{"type":"string","maxLength":100},"additionalInformation":{"type":"string","nullable":true,"maxLength":1500},"paymentTerms":{"allOf":[{"ref":"Duration2"}]}}}',
    ),
  ],

  ["PriceId", parseRuntimeSchema('{"type":"string","pattern":"^pri_[a-z\\\\d]{26}$"}')],

  ["ProductId", parseRuntimeSchema('{"type":"string","pattern":"^pro_[a-z\\\\d]{26}$"}')],

  ["PriceName", parseRuntimeSchema('{"type":"string","minLength":1,"maxLength":150}')],

  [
    "MoneyOptionalCurrency",
    parseRuntimeSchema(
      '{"type":"object","required":["amount"],"properties":{"amount":{"type":"string"},"currencyCode":{"ref":"CurrencyCode"}}}',
    ),
  ],

  [
    "PriceTrialUnitPriceOverride",
    parseRuntimeSchema(
      '{"type":"object","required":["countryCodes","unitPrice"],"properties":{"countryCodes":{"type":"array","minItems":1,"items":{"ref":"CountryCode"}},"unitPrice":{"allOf":[{"ref":"MoneyOptionalCurrency"}]}}}',
    ),
  ],

  [
    "PriceTrialDuration",
    parseRuntimeSchema(
      '{"type":"object","required":["interval","frequency","requiresPaymentMethod"],"properties":{"interval":{"allOf":[{"ref":"DurationInterval"}]},"frequency":{"type":"integer","minimum":1},"requiresPaymentMethod":{"allOf":[{"ref":"PriceRequiresPaymentMethod"}]},"unitPrice":{"ref":"MoneyOptionalCurrency"},"unitPriceOverrides":{"type":"array","maxItems":250,"items":{"ref":"PriceTrialUnitPriceOverride"}}}}',
    ),
  ],

  [
    "Money",
    parseRuntimeSchema(
      '{"type":"object","required":["amount","currencyCode"],"properties":{"amount":{"type":"string"},"currencyCode":{"ref":"CurrencyCode"}}}',
    ),
  ],

  [
    "UnitPriceOverride",
    parseRuntimeSchema(
      '{"type":"object","required":["countryCodes","unitPrice"],"properties":{"countryCodes":{"type":"array","minItems":1,"items":{"ref":"CountryCode"}},"unitPrice":{"allOf":[{"ref":"Money"}]}}}',
    ),
  ],

  [
    "PriceQuantity",
    parseRuntimeSchema(
      '{"type":"object","required":["minimum","maximum"],"properties":{"minimum":{"type":"integer","minimum":1,"maximum":999999999},"maximum":{"type":"integer","minimum":1,"maximum":999999999}}}',
    ),
  ],

  [
    "Totals",
    parseRuntimeSchema(
      '{"type":"object","required":["subtotal","discount","tax","total"],"properties":{"subtotal":{"type":"string"},"discount":{"type":"string"},"tax":{"type":"string"},"total":{"type":"string"}}}',
    ),
  ],

  [
    "TransactionDetailsTaxRatesUsedItem",
    parseRuntimeSchema(
      '{"type":"object","required":["taxRate","totals"],"properties":{"taxRate":{"type":"string"},"totals":{"allOf":[{"ref":"Totals"}]}}}',
    ),
  ],

  [
    "TransactionTotals",
    parseRuntimeSchema(
      '{"type":"object","required":["subtotal","discount","tax","total","credit","creditToBalance","balance","grandTotal","grandTotalTax","fee","earnings","currencyCode"],"properties":{"subtotal":{"type":"string"},"discount":{"type":"string"},"tax":{"type":"string"},"total":{"type":"string"},"credit":{"type":"string"},"creditToBalance":{"type":"string"},"balance":{"type":"string"},"grandTotal":{"type":"string"},"grandTotalTax":{"type":"string"},"fee":{"type":"string","nullable":true},"earnings":{"type":"string","nullable":true},"currencyCode":{"allOf":[{"ref":"CurrencyCode"}]}}}',
    ),
  ],

  [
    "TransactionTotalsAdjusted",
    parseRuntimeSchema(
      '{"type":"object","required":["subtotal","tax","total","grandTotal","grandTotalTax","fee","retainedFee","earnings","currencyCode"],"properties":{"subtotal":{"type":"string"},"tax":{"type":"string"},"total":{"type":"string"},"grandTotal":{"type":"string"},"grandTotalTax":{"type":"string"},"fee":{"type":"string","nullable":true},"retainedFee":{"type":"string"},"earnings":{"type":"string","nullable":true},"currencyCode":{"allOf":[{"ref":"CurrencyCode"}]}}}',
    ),
  ],

  [
    "TransactionPayoutTotals",
    parseRuntimeSchema(
      '{"type":"object","required":["subtotal","discount","tax","total","credit","creditToBalance","balance","grandTotal","grandTotalTax","fee","earnings","currencyCode","exchangeRate","feeRate"],"properties":{"subtotal":{"type":"string"},"discount":{"type":"string"},"tax":{"type":"string"},"total":{"type":"string"},"credit":{"type":"string"},"creditToBalance":{"type":"string"},"balance":{"type":"string"},"grandTotal":{"type":"string"},"grandTotalTax":{"type":"string"},"fee":{"type":"string"},"earnings":{"type":"string"},"currencyCode":{"allOf":[{"ref":"CurrencyCodePayout"}]},"exchangeRate":{"allOf":[{"ref":"CurrencyExchangeRate"}]},"feeRate":{"type":"string"}}}',
    ),
  ],

  [
    "TransactionPayoutTotalsAdjustedChargebackFeeOriginal",
    parseRuntimeSchema(
      '{"type":"object","required":["amount","currencyCode"],"properties":{"amount":{"type":"string"},"currencyCode":{"allOf":[{"ref":"CurrencyCodeChargeback"}]}}}',
    ),
  ],

  [
    "TransactionPayoutTotalsAdjustedChargebackFee",
    parseRuntimeSchema(
      '{"type":"object","required":["amount","original"],"properties":{"amount":{"type":"string"},"original":{"ref":"TransactionPayoutTotalsAdjustedChargebackFeeOriginal"}}}',
    ),
  ],

  [
    "TransactionPayoutTotalsAdjusted",
    parseRuntimeSchema(
      '{"type":"object","required":["subtotal","tax","total","fee","retainedFee","chargebackFee","earnings","currencyCode","exchangeRate"],"properties":{"subtotal":{"type":"string"},"tax":{"type":"string"},"total":{"type":"string"},"fee":{"type":"string"},"retainedFee":{"type":"string"},"chargebackFee":{"allOf":[{"ref":"TransactionPayoutTotalsAdjustedChargebackFee"}]},"earnings":{"type":"string"},"currencyCode":{"allOf":[{"ref":"CurrencyCodePayout"}]},"exchangeRate":{"ref":"CurrencyExchangeRate"}}}',
    ),
  ],

  ["ProductName", parseRuntimeSchema('{"type":"string","minLength":1,"maxLength":200}')],

  ["EmptyString", parseRuntimeSchema('{"type":"string","minLength":0,"maxLength":0}')],

  [
    "Product",
    parseRuntimeSchema(
      '{"type":"object","required":["id","name","description","type","taxCategory","imageUrl","customData","status","importMeta","createdAt","updatedAt"],"properties":{"id":{"allOf":[{"ref":"ProductId"}]},"name":{"ref":"ProductName"},"description":{"type":"string","nullable":true,"maxLength":2048},"type":{"allOf":[{"ref":"CatalogType"}]},"taxCategory":{"ref":"TaxCategory"},"imageUrl":{"anyOf":[{"ref":"ImageUrl"},{"type":"null"},{"ref":"EmptyString"}]},"customData":{"ref":"CustomData"},"status":{"allOf":[{"ref":"Status"}]},"importMeta":{"ref":"ImportMeta"},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]}}}',
    ),
  ],

  ["PaymentMethodId", parseRuntimeSchema('{"type":"string","pattern":"^paymtd_[a-z\\\\d]{26}$"}')],

  [
    "KoreaLocalUnderlyingDetails",
    parseRuntimeSchema(
      '{"type":"object","required":["type"],"properties":{"type":{"allOf":[{"ref":"KoreaLocalUnderlyingPaymentMethodType"}]}}}',
    ),
  ],

  [
    "UnderlyingDetails",
    parseRuntimeSchema(
      '{"type":"object","required":["koreaLocal"],"properties":{"koreaLocal":{"ref":"KoreaLocalUnderlyingDetails"}}}',
    ),
  ],

  [
    "Card",
    parseRuntimeSchema(
      '{"type":"object","required":["type","last4","expiryMonth","expiryYear","cardholderName"],"properties":{"type":{"ref":"CardType"},"last4":{"ref":"CardLast4"},"expiryMonth":{"ref":"CardExpiryMonth"},"expiryYear":{"ref":"CardExpiryYear"},"cardholderName":{"ref":"CardCardholderName"}}}',
    ),
  ],

  [
    "TransactionPaypal",
    parseRuntimeSchema(
      '{"type":"object","required":["email","reference"],"properties":{"email":{"type":"string"},"reference":{"type":"string","nullable":true}}}',
    ),
  ],

  [
    "MethodDetails",
    parseRuntimeSchema(
      '{"type":"object","required":["type","underlyingDetails","southKoreaLocalCard","card","paypal"],"properties":{"type":{"ref":"TransactionPaymentMethodType"},"underlyingDetails":{"ref":"UnderlyingDetails"},"southKoreaLocalCard":{"ref":"SouthKoreaLocalCard"},"card":{"ref":"Card"},"paypal":{"ref":"TransactionPaypal"}}}',
    ),
  ],

  [
    "TransactionPaymentAttempt",
    parseRuntimeSchema(
      '{"type":"object","required":["paymentAttemptId","storedPaymentMethodId","paymentMethodId","amount","status","errorCode","methodDetails","createdAt","capturedAt"],"properties":{"paymentAttemptId":{"type":"string"},"storedPaymentMethodId":{"type":"string"},"paymentMethodId":{"ref":"PaymentMethodId"},"amount":{"type":"string"},"status":{"ref":"PaymentAttemptStatus"},"errorCode":{"ref":"ErrorCode"},"methodDetails":{"ref":"MethodDetails"},"createdAt":{"ref":"CreatedAt"},"capturedAt":{"ref":"Timestamp"}}}',
    ),
  ],

  [
    "TransactionCheckout",
    parseRuntimeSchema(
      '{"type":"object","required":["url"],"properties":{"url":{"type":"string","nullable":true,"minLength":1,"maxLength":2048}}}',
    ),
  ],

  [
    "DiscountRestrictTo",
    parseRuntimeSchema('{"type":"string","pattern":"^(pri|pro)_[a-z\\\\d]{26}$"}'),
  ],

  ["DiscountGroupId", parseRuntimeSchema('{"type":"string","pattern":"^dsg_[a-z\\\\d]{26}$"}')],

  ["SavedAt", parseRuntimeSchema('{"type":"string","format":"date-time"}')],

  ["PaddleId", parseRuntimeSchema('{"type":"string","pattern":"^[a-z]{3,10}_[a-z\\\\d]{26}$"}')],

  [
    "SubscriptionDiscount",
    parseRuntimeSchema(
      '{"type":"object","required":["id","startsAt","endsAt","type"],"properties":{"id":{"ref":"DiscountId"},"startsAt":{"ref":"Timestamp"},"endsAt":{"ref":"Timestamp"},"type":{"ref":"SubscriptionDiscountType"}}}',
    ),
  ],

  [
    "SubscriptionScheduledChange",
    parseRuntimeSchema(
      '{"type":"object","required":["action","effectiveAt","resumeAt"],"properties":{"action":{"allOf":[{"ref":"SubscriptionScheduledChangeAction"}]},"effectiveAt":{"allOf":[{"ref":"Timestamp"}]},"resumeAt":{"ref":"Timestamp"}}}',
    ),
  ],

  [
    "SubscriptionManagementUrls",
    parseRuntimeSchema(
      '{"type":"object","required":["updatePaymentMethod","cancel"],"properties":{"updatePaymentMethod":{"type":"string","nullable":true,"format":"uri"},"cancel":{"type":"string","format":"uri"}}}',
    ),
  ],
];

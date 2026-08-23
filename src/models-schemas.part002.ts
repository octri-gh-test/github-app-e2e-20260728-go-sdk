import type { RuntimeSchema } from "./models-schema-types";

const parseRuntimeSchema = (source: string): RuntimeSchema => JSON.parse(source) as RuntimeSchema;

export const modelSchemasPart002: readonly (readonly [string, RuntimeSchema])[] = [
  [
    "Price",
    parseRuntimeSchema(
      '{"type":"object","required":["id","productId","description","type","name","billingCycle","trialPeriod","taxMode","unitPrice","unitPriceOverrides","quantity","status","customData","importMeta","createdAt","updatedAt"],"properties":{"id":{"allOf":[{"ref":"PriceId"}]},"productId":{"allOf":[{"ref":"ProductId"}]},"description":{"type":"string","minLength":2,"maxLength":500},"type":{"allOf":[{"ref":"CatalogType"}]},"name":{"ref":"PriceName"},"billingCycle":{"ref":"Duration2"},"trialPeriod":{"ref":"PriceTrialDuration"},"taxMode":{"allOf":[{"ref":"TaxMode"}]},"unitPrice":{"allOf":[{"ref":"Money"}]},"unitPriceOverrides":{"type":"array","maxItems":250,"items":{"ref":"UnitPriceOverride"}},"quantity":{"allOf":[{"ref":"PriceQuantity"}]},"status":{"allOf":[{"ref":"Status"}]},"customData":{"ref":"CustomData"},"importMeta":{"ref":"ImportMeta"},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]}}}',
    ),
  ],

  [
    "ItemSubscription",
    parseRuntimeSchema(
      '{"type":"object","required":["status","quantity","recurring","createdAt","updatedAt","previouslyBilledAt","nextBilledAt","trialDates","price","product"],"properties":{"status":{"allOf":[{"ref":"ItemSubscriptionStatus"}]},"quantity":{"type":"number","minimum":1},"recurring":{"type":"boolean"},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]},"previouslyBilledAt":{"ref":"Timestamp"},"nextBilledAt":{"ref":"Timestamp"},"trialDates":{"ref":"TimePeriod"},"price":{"allOf":[{"ref":"Price"}]},"product":{"allOf":[{"ref":"Product"}]}}}',
    ),
  ],

  [
    "TransactionPreviewDetailsTaxRatesUsedItem",
    parseRuntimeSchema(
      '{"type":"object","required":["taxRate","totals"],"properties":{"taxRate":{"type":"string"},"totals":{"allOf":[{"ref":"Totals"}]}}}',
    ),
  ],

  [
    "ProductPreview",
    parseRuntimeSchema(
      '{"type":"object","required":["id","name","description","type","taxCategory","imageUrl","customData","status","importMeta","createdAt","updatedAt"],"properties":{"id":{"ref":"ProductId"},"name":{"ref":"ProductName"},"description":{"type":"string","nullable":true,"maxLength":2048},"type":{"allOf":[{"ref":"CatalogType"}]},"taxCategory":{"ref":"TaxCategory"},"imageUrl":{"anyOf":[{"ref":"ImageUrl"},{"type":"null"},{"ref":"EmptyString"}]},"customData":{"ref":"CustomData"},"status":{"allOf":[{"ref":"Status"}]},"importMeta":{"ref":"ImportMeta"},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]}}}',
    ),
  ],

  [
    "TransactionPreviewLineItem",
    parseRuntimeSchema(
      '{"type":"object","required":["priceId","quantity","taxRate","unitTotals","totals","product","proration"],"properties":{"priceId":{"ref":"PriceId"},"quantity":{"type":"integer"},"taxRate":{"type":"string"},"unitTotals":{"allOf":[{"ref":"Totals"}]},"totals":{"allOf":[{"ref":"Totals"}]},"product":{"allOf":[{"ref":"ProductPreview"}]},"proration":{"ref":"TransactionItemProration"}}}',
    ),
  ],

  [
    "TransactionPreviewDetails",
    parseRuntimeSchema(
      '{"type":"object","required":["taxRatesUsed","totals","lineItems"],"properties":{"taxRatesUsed":{"type":"array","items":{"ref":"TransactionPreviewDetailsTaxRatesUsedItem"}},"totals":{"allOf":[{"ref":"TransactionTotals"}]},"lineItems":{"type":"array","items":{"ref":"TransactionPreviewLineItem"}}}}',
    ),
  ],

  [
    "AdjustmentPreview",
    parseRuntimeSchema(
      '{"type":"object","required":["transactionId","items","totals"],"properties":{"transactionId":{"allOf":[{"ref":"TransactionId"}]},"items":{"type":"array","maxItems":100,"items":{"ref":"AdjustmentItem"}},"totals":{"allOf":[{"ref":"AdjustmentTotals"}]}}}',
    ),
  ],

  [
    "SubscriptionNextTransaction",
    parseRuntimeSchema(
      '{"type":"object","required":["billingPeriod","details","adjustments"],"properties":{"billingPeriod":{"allOf":[{"ref":"TimePeriod"}]},"details":{"ref":"TransactionPreviewDetails"},"adjustments":{"type":"array","items":{"ref":"AdjustmentPreview"}}}}',
    ),
  ],

  [
    "ImportMetaSubscription",
    parseRuntimeSchema(
      '{"type":"object","required":["importedFrom"],"properties":{"externalId":{"ref":"ExternalId"},"importedFrom":{"type":"string","minLength":1,"maxLength":200}}}',
    ),
  ],

  [
    "SubscriptionConsentRequirementId",
    parseRuntimeSchema('{"type":"string","pattern":"^subconreq_[a-z\\\\d]{26}$"}'),
  ],

  [
    "SubscriptionConsentRequirement",
    parseRuntimeSchema(
      '{"type":"object","required":["id","requirement","status","createdAt","consentPeriod","grantedAt","voidedAt"],"properties":{"id":{"ref":"SubscriptionConsentRequirementId"},"requirement":{"allOf":[{"ref":"SubscriptionConsentRequirementType"}]},"status":{"allOf":[{"ref":"SubscriptionConsentRequirementStatus"}]},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"consentPeriod":{"ref":"TimePeriod"},"grantedAt":{"ref":"Timestamp"},"voidedAt":{"ref":"Timestamp"}}}',
    ),
  ],

  [
    "CustomerCreate",
    parseRuntimeSchema(
      '{"type":"object","required":["email"],"properties":{"id":{"allOf":[{"ref":"CustomerId"}]},"name":{"ref":"Name"},"email":{"allOf":[{"ref":"Email"}]},"marketingConsent":{"type":"boolean"},"customData":{"ref":"CustomData"},"locale":{"type":"string"},"importMeta":{"ref":"ImportMeta"}}}',
    ),
  ],

  [
    "Customer",
    parseRuntimeSchema(
      '{"type":"object","required":["id","name","email","marketingConsent","status","customData","locale","createdAt","updatedAt","importMeta"],"properties":{"id":{"allOf":[{"ref":"CustomerId"}]},"name":{"ref":"Name"},"email":{"allOf":[{"ref":"Email"}]},"marketingConsent":{"type":"boolean"},"status":{"allOf":[{"ref":"Status"}]},"customData":{"ref":"CustomData"},"locale":{"type":"string"},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]},"importMeta":{"ref":"ImportMeta"}}}',
    ),
  ],

  [
    "TransactionItem",
    parseRuntimeSchema(
      '{"type":"object","required":["price","quantity","proration"],"properties":{"price":{"allOf":[{"ref":"Price"}]},"quantity":{"type":"integer"},"proration":{"ref":"TransactionItemProration"}}}',
    ),
  ],

  [
    "TransactionDetailsLineItem",
    parseRuntimeSchema(
      '{"type":"object","required":["priceId","quantity","proration","taxRate","unitTotals","totals","product","id"],"properties":{"priceId":{"allOf":[{"ref":"PriceId"}]},"quantity":{"type":"integer"},"proration":{"ref":"TransactionItemProration"},"taxRate":{"type":"string"},"unitTotals":{"allOf":[{"ref":"Totals"}]},"totals":{"allOf":[{"ref":"Totals"}]},"product":{"allOf":[{"ref":"Product"}]},"id":{"allOf":[{"ref":"TransactionItemId"}]}}}',
    ),
  ],

  [
    "TransactionDetails",
    parseRuntimeSchema(
      '{"type":"object","required":["taxRatesUsed","totals","adjustedTotals","payoutTotals","adjustedPayoutTotals","lineItems"],"properties":{"taxRatesUsed":{"type":"array","items":{"ref":"TransactionDetailsTaxRatesUsedItem"}},"totals":{"ref":"TransactionTotals"},"adjustedTotals":{"ref":"TransactionTotalsAdjusted"},"payoutTotals":{"ref":"TransactionPayoutTotals"},"adjustedPayoutTotals":{"ref":"TransactionPayoutTotalsAdjusted"},"lineItems":{"type":"array","items":{"ref":"TransactionDetailsLineItem"}}}}',
    ),
  ],

  [
    "Transaction",
    parseRuntimeSchema(
      '{"type":"object","required":["id","status","customerId","addressId","businessId","customData","currencyCode","origin","subscriptionId","invoiceId","invoiceNumber","collectionMode","discountId","billingDetails","billingPeriod","items","details","payments","checkout","createdAt","updatedAt","billedAt","revisedAt"],"properties":{"id":{"allOf":[{"ref":"TransactionId"}]},"status":{"ref":"TransactionStatus"},"customerId":{"ref":"CustomerId"},"addressId":{"ref":"AddressId"},"businessId":{"ref":"BusinessId"},"customData":{"ref":"CustomData"},"currencyCode":{"allOf":[{"ref":"CurrencyCode"}]},"origin":{"allOf":[{"ref":"TransactionOrigin"}]},"subscriptionId":{"ref":"SubscriptionId"},"invoiceId":{"type":"string","nullable":true,"pattern":"^inv_[a-z\\\\d]{26}$"},"invoiceNumber":{"ref":"DocumentNumber"},"collectionMode":{"allOf":[{"ref":"CollectionMode"}]},"discountId":{"ref":"DiscountId"},"billingDetails":{"ref":"BillingDetails"},"billingPeriod":{"ref":"TimePeriod"},"items":{"type":"array","minItems":1,"maxItems":100,"items":{"ref":"TransactionItem"}},"details":{"allOf":[{"ref":"TransactionDetails"}]},"payments":{"type":"array","items":{"ref":"TransactionPaymentAttempt"}},"checkout":{"ref":"TransactionCheckout"},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]},"billedAt":{"ref":"Timestamp"},"revisedAt":{"ref":"Timestamp"}}}',
    ),
  ],

  [
    "CustomerIncludes",
    parseRuntimeSchema(
      '{"type":"object","required":["id","name","email","marketingConsent","status","customData","locale","createdAt","updatedAt","importMeta"],"properties":{"id":{"allOf":[{"ref":"CustomerId"}]},"name":{"ref":"Name"},"email":{"allOf":[{"ref":"Email"}]},"marketingConsent":{"type":"boolean"},"status":{"allOf":[{"ref":"Status"}]},"customData":{"ref":"CustomData"},"locale":{"type":"string"},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]},"importMeta":{"ref":"ImportMeta"}}}',
    ),
  ],

  [
    "CustomerBalance",
    parseRuntimeSchema(
      '{"type":"object","required":["available","reserved","used"],"properties":{"available":{"type":"string"},"reserved":{"type":"string"},"used":{"type":"string"}}}',
    ),
  ],

  [
    "CreditBalance",
    parseRuntimeSchema(
      '{"type":"object","required":["customerId","currencyCode","balance"],"properties":{"customerId":{"allOf":[{"ref":"CustomerId"}]},"currencyCode":{"allOf":[{"ref":"CurrencyCode"}]},"balance":{"allOf":[{"ref":"CustomerBalance"}]}}}',
    ),
  ],

  [
    "CustomerAuthenticationToken",
    parseRuntimeSchema(
      '{"type":"object","required":["customerAuthToken","expiresAt"],"properties":{"customerAuthToken":{"ref":"CustomerAuthToken"},"expiresAt":{"allOf":[{"ref":"Timestamp"}]}}}',
    ),
  ],

  [
    "CustomerPortalSessionId",
    parseRuntimeSchema('{"type":"string","pattern":"^cpls_[a-z\\\\d]{26}$"}'),
  ],

  [
    "CustomerPortalSessionUrlsGeneral",
    parseRuntimeSchema(
      '{"type":"object","required":["overview"],"properties":{"overview":{"type":"string"}}}',
    ),
  ],

  [
    "CustomerPortalSessionUrlsSubscriptionsItem",
    parseRuntimeSchema(
      '{"type":"object","required":["id","cancelSubscription","updateSubscriptionPaymentMethod"],"properties":{"id":{"allOf":[{"ref":"SubscriptionId"}]},"cancelSubscription":{"type":"string"},"updateSubscriptionPaymentMethod":{"type":"string"}}}',
    ),
  ],

  [
    "CustomerPortalSessionUrls",
    parseRuntimeSchema(
      '{"type":"object","required":["general"],"properties":{"general":{"allOf":[{"ref":"CustomerPortalSessionUrlsGeneral"}]},"subscriptions":{"type":"array","maxItems":25,"items":{"ref":"CustomerPortalSessionUrlsSubscriptionsItem"}}}}',
    ),
  ],

  [
    "CustomerPortalSession",
    parseRuntimeSchema(
      '{"type":"object","required":["id","customerId","urls","createdAt"],"properties":{"id":{"allOf":[{"ref":"CustomerPortalSessionId"}]},"customerId":{"allOf":[{"ref":"CustomerId"}]},"urls":{"allOf":[{"ref":"CustomerPortalSessionUrls"}]},"createdAt":{"allOf":[{"ref":"Timestamp"}]}}}',
    ),
  ],

  [
    "CustomerPortalSessionCreate",
    parseRuntimeSchema(
      '{"type":"object","properties":{"subscriptionIds":{"type":"array","maxItems":25,"items":{"ref":"SubscriptionId"}}}}',
    ),
  ],

  [
    "DiscountGroup",
    parseRuntimeSchema(
      '{"type":"object","required":["id","name","status","createdAt","updatedAt","importMeta"],"properties":{"id":{"allOf":[{"ref":"DiscountGroupId"}]},"name":{"type":"string","minLength":1,"maxLength":500},"status":{"ref":"Status"},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]},"importMeta":{"ref":"ImportMeta"}}}',
    ),
  ],

  [
    "DiscountGroupCreate",
    parseRuntimeSchema(
      '{"type":"object","required":["name"],"properties":{"name":{"type":"string","minLength":1,"maxLength":500}}}',
    ),
  ],

  [
    "DiscountGroupUpdate",
    parseRuntimeSchema(
      '{"type":"object","properties":{"status":{"ref":"Status"},"name":{"type":"string","minLength":1,"maxLength":500}}}',
    ),
  ],

  [
    "DiscountCreate",
    parseRuntimeSchema(
      '{"type":"object","required":["description","type","amount"],"properties":{"id":{"allOf":[{"ref":"DiscountId"}]},"status":{"allOf":[{"ref":"DiscountStatus"}]},"description":{"type":"string","minLength":1,"maxLength":500},"enabledForCheckout":{"type":"boolean"},"code":{"ref":"DiscountCode"},"type":{"allOf":[{"ref":"DiscountType"}]},"mode":{"allOf":[{"ref":"DiscountMode"}]},"amount":{"type":"string"},"currencyCode":{"ref":"CurrencyCode"},"recur":{"type":"boolean"},"maximumRecurringIntervals":{"type":"integer","nullable":true,"minimum":1},"usageLimit":{"type":"integer","nullable":true,"minimum":1},"restrictTo":{"type":"array","nullable":true,"items":{"ref":"DiscountRestrictTo"}},"expiresAt":{"ref":"Timestamp"},"customData":{"ref":"CustomData"},"timesUsed":{"type":"integer"},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]},"discountGroupId":{"ref":"DiscountGroupId"},"importMeta":{"ref":"ImportMeta"}}}',
    ),
  ],

  [
    "DiscountIncludes",
    parseRuntimeSchema(
      '{"type":"object","required":["id","status","description","enabledForCheckout","code","type","mode","amount","currencyCode","recur","maximumRecurringIntervals","usageLimit","restrictTo","expiresAt","customData","timesUsed","discountGroupId","createdAt","updatedAt","importMeta"],"properties":{"id":{"allOf":[{"ref":"DiscountId"}]},"status":{"allOf":[{"ref":"DiscountStatus"}]},"description":{"type":"string","minLength":1,"maxLength":500},"enabledForCheckout":{"type":"boolean"},"code":{"ref":"DiscountCode"},"type":{"ref":"DiscountType"},"mode":{"allOf":[{"ref":"DiscountMode"}]},"amount":{"type":"string"},"currencyCode":{"ref":"CurrencyCode"},"recur":{"type":"boolean"},"maximumRecurringIntervals":{"type":"integer","nullable":true,"minimum":1},"usageLimit":{"type":"integer","nullable":true,"minimum":1},"restrictTo":{"type":"array","nullable":true,"items":{"ref":"DiscountRestrictTo"}},"expiresAt":{"ref":"Timestamp"},"customData":{"ref":"CustomData"},"timesUsed":{"type":"integer"},"discountGroupId":{"ref":"DiscountGroupId"},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]},"importMeta":{"ref":"ImportMeta"},"discountGroup":{"allOf":[{"ref":"DiscountGroup"}]}}}',
    ),
  ],

  [
    "Discount",
    parseRuntimeSchema(
      '{"type":"object","required":["id","status","description","enabledForCheckout","code","type","mode","amount","currencyCode","recur","maximumRecurringIntervals","usageLimit","restrictTo","expiresAt","customData","timesUsed","discountGroupId","createdAt","updatedAt","importMeta"],"properties":{"id":{"allOf":[{"ref":"DiscountId"}]},"status":{"allOf":[{"ref":"DiscountStatus"}]},"description":{"type":"string","minLength":1,"maxLength":500},"enabledForCheckout":{"type":"boolean"},"code":{"ref":"DiscountCode"},"type":{"ref":"DiscountType"},"mode":{"allOf":[{"ref":"DiscountMode"}]},"amount":{"type":"string"},"currencyCode":{"ref":"CurrencyCode"},"recur":{"type":"boolean"},"maximumRecurringIntervals":{"type":"integer","nullable":true,"minimum":1},"usageLimit":{"type":"integer","nullable":true,"minimum":1},"restrictTo":{"type":"array","nullable":true,"items":{"ref":"DiscountRestrictTo"}},"expiresAt":{"ref":"Timestamp"},"customData":{"ref":"CustomData"},"timesUsed":{"type":"integer"},"discountGroupId":{"ref":"DiscountGroupId"},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]},"importMeta":{"ref":"ImportMeta"}}}',
    ),
  ],

  [
    "DiscountUpdate",
    parseRuntimeSchema(
      '{"type":"object","properties":{"id":{"allOf":[{"ref":"DiscountId"}]},"status":{"ref":"DiscountStatus"},"description":{"type":"string","minLength":1,"maxLength":500},"enabledForCheckout":{"type":"boolean"},"code":{"ref":"DiscountCode"},"type":{"allOf":[{"ref":"DiscountType"}]},"mode":{"allOf":[{"ref":"DiscountMode"}]},"amount":{"type":"string"},"currencyCode":{"ref":"CurrencyCode"},"recur":{"type":"boolean"},"maximumRecurringIntervals":{"type":"integer","nullable":true,"minimum":1},"usageLimit":{"type":"integer","nullable":true,"minimum":1},"restrictTo":{"type":"array","nullable":true,"items":{"ref":"DiscountRestrictTo"}},"expiresAt":{"ref":"Timestamp"},"customData":{"ref":"CustomData"},"timesUsed":{"type":"integer"},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]},"discountGroupId":{"ref":"DiscountGroupId"},"importMeta":{"ref":"ImportMeta"}}}',
    ),
  ],

  [
    "EventType",
    parseRuntimeSchema(
      '{"type":"object","required":["name","description","group","availableVersions"],"properties":{"name":{"allOf":[{"ref":"EventTypeName"}]},"description":{"type":"string"},"group":{"type":"string"},"availableVersions":{"type":"array","items":{"type":"integer"}}}}',
    ),
  ],

  [
    "Event",
    parseRuntimeSchema(
      '{"type":"object","required":["eventId","eventType","occurredAt","data"],"properties":{"eventId":{"allOf":[{"ref":"EventId"}]},"eventType":{"allOf":[{"ref":"EventTypeName"}]},"occurredAt":{"allOf":[{"ref":"Timestamp"}]},"data":{"allOf":[{"ref":"EventData"}]}}}',
    ),
  ],

  [
    "AddressPreview",
    parseRuntimeSchema(
      '{"type":"object","required":["postalCode","countryCode"],"properties":{"postalCode":{"type":"string","nullable":true,"maxLength":200},"countryCode":{"allOf":[{"ref":"CountryCode"}]}}}',
    ),
  ],

  [
    "TransactionPriceCreateWithProductId",
    parseRuntimeSchema(
      '{"type":"object","required":["description","unitPrice","productId"],"properties":{"description":{"type":"string","minLength":2,"maxLength":500},"name":{"type":"string","nullable":true,"minLength":1,"maxLength":150},"billingCycle":{"ref":"Duration2"},"trialPeriod":{"ref":"Duration2"},"taxMode":{"allOf":[{"ref":"TaxMode"}]},"unitPrice":{"allOf":[{"ref":"Money"}]},"unitPriceOverrides":{"type":"array","maxItems":250,"items":{"ref":"UnitPriceOverride"}},"quantity":{"allOf":[{"ref":"PriceQuantity"}]},"customData":{"ref":"CustomData"},"productId":{"allOf":[{"ref":"ProductId"}]}}}',
    ),
  ],

  [
    "IpAddressResponseData",
    parseRuntimeSchema(
      '{"type":"object","required":["ipv4Cidrs"],"properties":{"ipv4Cidrs":{"type":"array","items":{"type":"string"}}}}',
    ),
  ],

  [
    "IpAddressResponse",
    parseRuntimeSchema(
      '{"type":"object","required":["data","meta"],"properties":{"data":{"ref":"IpAddressResponseData"},"meta":{"ref":"Meta"}}}',
    ),
  ],

  [
    "MetricsTimeseriesMonthlyRecurringRevenueDatapoint",
    parseRuntimeSchema(
      '{"type":"object","required":["timestamp","amount"],"properties":{"timestamp":{"allOf":[{"ref":"Timestamp"}]},"amount":{"type":"string"}}}',
    ),
  ],

  [
    "MetricsTimeseriesMonthlyRecurringRevenue",
    parseRuntimeSchema(
      '{"type":"object","required":["currencyCode","timeseries","startsAt","endsAt","interval","updatedAt"],"properties":{"currencyCode":{"allOf":[{"ref":"CurrencyCode"}]},"timeseries":{"type":"array","items":{"ref":"MetricsTimeseriesMonthlyRecurringRevenueDatapoint"}},"startsAt":{"allOf":[{"ref":"Timestamp"}]},"endsAt":{"allOf":[{"ref":"Timestamp"}]},"interval":{"allOf":[{"ref":"MetricsInterval"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]}}}',
    ),
  ],

  [
    "MetricsTimeseriesActiveSubscribersDatapoint",
    parseRuntimeSchema(
      '{"type":"object","required":["timestamp","count"],"properties":{"timestamp":{"allOf":[{"ref":"Timestamp"}]},"count":{"type":"integer"}}}',
    ),
  ],

  [
    "MetricsTimeseriesActiveSubscribers",
    parseRuntimeSchema(
      '{"type":"object","required":["timeseries","startsAt","endsAt","interval","updatedAt"],"properties":{"timeseries":{"type":"array","items":{"ref":"MetricsTimeseriesActiveSubscribersDatapoint"}},"startsAt":{"allOf":[{"ref":"Timestamp"}]},"endsAt":{"allOf":[{"ref":"Timestamp"}]},"interval":{"allOf":[{"ref":"MetricsInterval"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]}}}',
    ),
  ],

  [
    "MetricsTimeseriesMonthlyRecurringRevenueChange",
    parseRuntimeSchema(
      '{"type":"object","required":["currencyCode","timeseries","startsAt","endsAt","interval","updatedAt"],"properties":{"currencyCode":{"allOf":[{"ref":"CurrencyCode"}]},"timeseries":{"type":"array","items":{"ref":"MetricsTimeseriesMonthlyRecurringRevenueDatapoint"}},"startsAt":{"allOf":[{"ref":"Timestamp"}]},"endsAt":{"allOf":[{"ref":"Timestamp"}]},"interval":{"allOf":[{"ref":"MetricsInterval"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]}}}',
    ),
  ],

  [
    "MetricsTimeseriesRevenueDatapoint",
    parseRuntimeSchema(
      '{"type":"object","required":["timestamp","amount","count"],"properties":{"timestamp":{"allOf":[{"ref":"Timestamp"}]},"amount":{"type":"string"},"count":{"type":"integer"}}}',
    ),
  ],

  [
    "MetricsTimeseriesRevenue",
    parseRuntimeSchema(
      '{"type":"object","required":["currencyCode","timeseries","startsAt","endsAt","interval","updatedAt"],"properties":{"currencyCode":{"allOf":[{"ref":"CurrencyCode"}]},"timeseries":{"type":"array","items":{"ref":"MetricsTimeseriesRevenueDatapoint"}},"startsAt":{"allOf":[{"ref":"Timestamp"}]},"endsAt":{"allOf":[{"ref":"Timestamp"}]},"interval":{"allOf":[{"ref":"MetricsInterval"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]}}}',
    ),
  ],

  [
    "MetricsTimeseriesRefundsDatapoint",
    parseRuntimeSchema(
      '{"type":"object","required":["timestamp","amount"],"properties":{"timestamp":{"allOf":[{"ref":"Timestamp"}]},"amount":{"type":"string"}}}',
    ),
  ],

  [
    "MetricsTimeseriesRefunds",
    parseRuntimeSchema(
      '{"type":"object","required":["currencyCode","timeseries","startsAt","endsAt","interval","updatedAt"],"properties":{"currencyCode":{"allOf":[{"ref":"CurrencyCode"}]},"timeseries":{"type":"array","items":{"ref":"MetricsTimeseriesRefundsDatapoint"}},"startsAt":{"allOf":[{"ref":"Timestamp"}]},"endsAt":{"allOf":[{"ref":"Timestamp"}]},"interval":{"allOf":[{"ref":"MetricsInterval"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]}}}',
    ),
  ],

  [
    "MetricsTimeseriesChargebacksDatapoint",
    parseRuntimeSchema(
      '{"type":"object","required":["timestamp","count"],"properties":{"timestamp":{"allOf":[{"ref":"Timestamp"}]},"count":{"type":"integer"}}}',
    ),
  ],

  [
    "MetricsTimeseriesChargebacks",
    parseRuntimeSchema(
      '{"type":"object","required":["timeseries","startsAt","endsAt","interval","updatedAt"],"properties":{"timeseries":{"type":"array","items":{"ref":"MetricsTimeseriesChargebacksDatapoint"}},"startsAt":{"allOf":[{"ref":"Timestamp"}]},"endsAt":{"allOf":[{"ref":"Timestamp"}]},"interval":{"allOf":[{"ref":"MetricsInterval"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]}}}',
    ),
  ],

  [
    "MetricsTimeseriesCheckoutConversionDatapoint",
    parseRuntimeSchema(
      '{"type":"object","required":["timestamp","count","completedCount","rate"],"properties":{"timestamp":{"allOf":[{"ref":"Timestamp"}]},"count":{"type":"integer"},"completedCount":{"type":"integer"},"rate":{"type":"string"}}}',
    ),
  ],

  [
    "MetricsTimeseriesCheckoutConversion",
    parseRuntimeSchema(
      '{"type":"object","required":["timeseries","startsAt","endsAt","interval","updatedAt"],"properties":{"timeseries":{"type":"array","items":{"ref":"MetricsTimeseriesCheckoutConversionDatapoint"}},"startsAt":{"allOf":[{"ref":"Timestamp"}]},"endsAt":{"allOf":[{"ref":"Timestamp"}]},"interval":{"allOf":[{"ref":"MetricsInterval"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]}}}',
    ),
  ],

  [
    "NotificationSettingId",
    parseRuntimeSchema('{"type":"string","pattern":"^ntfset_[a-z\\\\d]{26}$"}'),
  ],

  [
    "NotificationSetting",
    parseRuntimeSchema(
      '{"type":"object","required":["id","description","type","destination","active","apiVersion","includeSensitiveFields","subscribedEvents","endpointSecretKey","trafficSource"],"properties":{"id":{"allOf":[{"ref":"NotificationSettingId"}]},"description":{"type":"string","minLength":1,"maxLength":500},"type":{"allOf":[{"ref":"NotificationSettingType"}]},"destination":{"type":"string","minLength":1,"maxLength":2048},"active":{"type":"boolean"},"apiVersion":{"type":"integer","minimum":1},"includeSensitiveFields":{"type":"boolean"},"subscribedEvents":{"type":"array","items":{"ref":"EventType"}},"endpointSecretKey":{"type":"string","pattern":"^pdl_ntfset_[a-zA-Z0-9]{26}_[a-zA-Z0-9]{32}$"},"trafficSource":{"allOf":[{"ref":"NotificationSettingTrafficSource"}]}}}',
    ),
  ],

  [
    "NotificationSettingCreate",
    parseRuntimeSchema(
      '{"type":"object","required":["description","type","destination","subscribedEvents"],"properties":{"id":{"allOf":[{"ref":"NotificationSettingId"}]},"description":{"type":"string","minLength":1,"maxLength":500},"type":{"allOf":[{"ref":"NotificationSettingType"}]},"destination":{"type":"string","minLength":1,"maxLength":2048},"active":{"type":"boolean"},"apiVersion":{"type":"integer","minimum":1},"includeSensitiveFields":{"type":"boolean"},"subscribedEvents":{"type":"array","items":{"ref":"EventTypeName"}},"endpointSecretKey":{"type":"string","pattern":"^pdl_ntfset_[a-zA-Z0-9]{26}_[a-zA-Z0-9]{32}$"},"trafficSource":{"allOf":[{"ref":"NotificationSettingTrafficSource"}]}}}',
    ),
  ],

  [
    "NotificationSettingUpdate",
    parseRuntimeSchema(
      '{"type":"object","properties":{"description":{"type":"string","minLength":1,"maxLength":500},"destination":{"type":"string","minLength":1,"maxLength":2048},"active":{"type":"boolean"},"apiVersion":{"type":"integer","minimum":1},"includeSensitiveFields":{"type":"boolean"},"subscribedEvents":{"type":"array","items":{"ref":"EventTypeName"}},"trafficSource":{"allOf":[{"ref":"NotificationSettingTrafficSource"}]}}}',
    ),
  ],

  ["NotificationId", parseRuntimeSchema('{"type":"string","pattern":"^ntf_[a-z\\\\d]{26}$"}')],

  [
    "NotificationPayload",
    parseRuntimeSchema(
      '{"type":"object","required":["eventId","eventType","occurredAt","data"],"properties":{"eventId":{"allOf":[{"ref":"EventId"}]},"eventType":{"allOf":[{"ref":"EventTypeName"}]},"occurredAt":{"allOf":[{"ref":"Timestamp"}]},"data":{"allOf":[{"ref":"EventData"}]},"notificationId":{"ref":"NotificationId"}}}',
    ),
  ],

  [
    "Notification",
    parseRuntimeSchema(
      '{"type":"object","required":["id","type","status","payload","occurredAt","deliveredAt","replayedAt","origin","lastAttemptAt","retryAt","timesAttempted","notificationSettingId"],"properties":{"id":{"allOf":[{"ref":"NotificationId"}]},"type":{"allOf":[{"ref":"EventTypeName"}]},"status":{"allOf":[{"ref":"NotificationStatus"}]},"payload":{"allOf":[{"ref":"NotificationPayload"}]},"occurredAt":{"allOf":[{"ref":"Timestamp"}]},"deliveredAt":{"ref":"Timestamp"},"replayedAt":{"ref":"Timestamp"},"origin":{"allOf":[{"ref":"NotificationOrigin"}]},"lastAttemptAt":{"ref":"Timestamp"},"retryAt":{"ref":"Timestamp"},"timesAttempted":{"type":"integer"},"notificationSettingId":{"allOf":[{"ref":"NotificationSettingId"}]}}}',
    ),
  ],

  [
    "NotificationLogId",
    parseRuntimeSchema('{"type":"string","pattern":"^ntflog_[a-z\\\\d]{26}$"}'),
  ],

  [
    "NotificationLog",
    parseRuntimeSchema(
      '{"type":"object","required":["id","responseCode","responseContentType","responseBody","attemptedAt"],"properties":{"id":{"allOf":[{"ref":"NotificationLogId"}]},"responseCode":{"type":"integer"},"responseContentType":{"type":"string","nullable":true},"responseBody":{"type":"string"},"attemptedAt":{"allOf":[{"ref":"Timestamp"}]}}}',
    ),
  ],

  [
    "NotificationReplay",
    parseRuntimeSchema(
      '{"type":"object","required":["notificationId"],"properties":{"notificationId":{"ref":"NotificationId"}}}',
    ),
  ],

  [
    "Paypal",
    parseRuntimeSchema(
      '{"type":"object","required":["email","reference"],"properties":{"email":{"type":"string"},"reference":{"type":"string"}}}',
    ),
  ],

  [
    "CustomerPaymentMethod",
    parseRuntimeSchema(
      '{"type":"object","required":["id","customerId","addressId","type","card","paypal","southKoreaLocalCard","origin","savedAt","updatedAt"],"properties":{"id":{"allOf":[{"ref":"PaymentMethodId"}]},"customerId":{"allOf":[{"ref":"CustomerId"}]},"addressId":{"allOf":[{"ref":"AddressId"}]},"type":{"allOf":[{"ref":"CustomerPaymentMethodType"}]},"card":{"ref":"Card"},"paypal":{"ref":"Paypal"},"underlyingDetails":{"ref":"UnderlyingDetails"},"southKoreaLocalCard":{"ref":"SouthKoreaLocalCard"},"origin":{"allOf":[{"ref":"CustomerPaymentMethodOrigin"}]},"savedAt":{"allOf":[{"ref":"SavedAt"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]}}}',
    ),
  ],

  [
    "PriceTrialDurationCreate",
    parseRuntimeSchema(
      '{"type":"object","required":["interval","frequency"],"properties":{"interval":{"allOf":[{"ref":"DurationInterval"}]},"frequency":{"type":"integer","minimum":1},"requiresPaymentMethod":{"allOf":[{"ref":"PriceRequiresPaymentMethod"}]},"unitPrice":{"ref":"MoneyOptionalCurrency"},"unitPriceOverrides":{"type":"array","maxItems":250,"items":{"ref":"PriceTrialUnitPriceOverride"}}}}',
    ),
  ],

  [
    "PriceCreate",
    parseRuntimeSchema(
      '{"type":"object","required":["description","productId","unitPrice"],"properties":{"id":{"allOf":[{"ref":"PriceId"}]},"description":{"type":"string","minLength":2,"maxLength":500,"pattern":".*\\\\S.*"},"type":{"allOf":[{"ref":"CatalogType"}]},"name":{"ref":"PriceName"},"productId":{"allOf":[{"ref":"ProductId"}]},"billingCycle":{"ref":"Duration2"},"trialPeriod":{"ref":"PriceTrialDurationCreate"},"taxMode":{"allOf":[{"ref":"TaxMode"}]},"unitPrice":{"allOf":[{"ref":"Money"}]},"unitPriceOverrides":{"type":"array","maxItems":250,"items":{"ref":"UnitPriceOverride"}},"quantity":{"allOf":[{"ref":"PriceQuantity"}]},"customData":{"ref":"CustomData"},"importMeta":{"ref":"ImportMeta"}}}',
    ),
  ],

  [
    "ProductCreate",
    parseRuntimeSchema(
      '{"type":"object","required":["name","taxCategory"],"properties":{"id":{"allOf":[{"ref":"ProductId"}]},"name":{"type":"string","minLength":1,"maxLength":200,"pattern":".*\\\\S.*"},"description":{"type":"string","nullable":true,"maxLength":2048},"type":{"allOf":[{"ref":"CatalogType"}]},"taxCategory":{"ref":"TaxCategory"},"imageUrl":{"anyOf":[{"ref":"ImageUrl"},{"type":"null"},{"ref":"EmptyString"}]},"customData":{"ref":"CustomData"},"importMeta":{"ref":"ImportMeta"}}}',
    ),
  ],

  [
    "PriceIncludes",
    parseRuntimeSchema(
      '{"type":"object","required":["id","productId","description","type","name","billingCycle","trialPeriod","taxMode","unitPrice","unitPriceOverrides","quantity","status","customData","importMeta","createdAt","updatedAt"],"properties":{"id":{"allOf":[{"ref":"PriceId"}]},"productId":{"allOf":[{"ref":"ProductId"}]},"description":{"type":"string","minLength":2,"maxLength":500},"type":{"allOf":[{"ref":"CatalogType"}]},"name":{"ref":"PriceName"},"billingCycle":{"ref":"Duration2"},"trialPeriod":{"ref":"PriceTrialDuration"},"taxMode":{"allOf":[{"ref":"TaxMode"}]},"unitPrice":{"allOf":[{"ref":"Money"}]},"unitPriceOverrides":{"type":"array","maxItems":250,"items":{"ref":"UnitPriceOverride"}},"quantity":{"allOf":[{"ref":"PriceQuantity"}]},"status":{"allOf":[{"ref":"Status"}]},"customData":{"ref":"CustomData"},"importMeta":{"ref":"ImportMeta"},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]},"product":{"allOf":[{"ref":"Product"}]}}}',
    ),
  ],

  [
    "PriceWithProductCollectionIncludes",
    parseRuntimeSchema(
      '{"type":"object","required":["id","productId","description","type","name","billingCycle","trialPeriod","taxMode","unitPrice","unitPriceOverrides","quantity","status","customData","importMeta","createdAt","updatedAt"],"properties":{"id":{"allOf":[{"ref":"PriceId"}]},"productId":{"allOf":[{"ref":"ProductId"}]},"description":{"type":"string","minLength":2,"maxLength":500},"type":{"allOf":[{"ref":"CatalogType"}]},"name":{"ref":"PriceName"},"billingCycle":{"ref":"Duration2"},"trialPeriod":{"ref":"PriceTrialDuration"},"taxMode":{"allOf":[{"ref":"TaxMode"}]},"unitPrice":{"allOf":[{"ref":"Money"}]},"unitPriceOverrides":{"type":"array","maxItems":250,"items":{"ref":"UnitPriceOverride"}},"quantity":{"allOf":[{"ref":"PriceQuantity"}]},"status":{"allOf":[{"ref":"Status"}]},"customData":{"ref":"CustomData"},"importMeta":{"ref":"ImportMeta"},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]},"product":{"allOf":[{"ref":"Product"}]}}}',
    ),
  ],

  [
    "PriceTrialDurationUpdate",
    parseRuntimeSchema(
      '{"type":"object","properties":{"interval":{"allOf":[{"ref":"DurationInterval"}]},"frequency":{"type":"integer","minimum":1},"requiresPaymentMethod":{"allOf":[{"ref":"PriceRequiresPaymentMethod"}]},"unitPrice":{"ref":"MoneyOptionalCurrency"},"unitPriceOverrides":{"type":"array","maxItems":250,"items":{"ref":"PriceTrialUnitPriceOverride"}}}}',
    ),
  ],

  [
    "PriceUpdate",
    parseRuntimeSchema(
      '{"type":"object","properties":{"description":{"type":"string","minLength":2,"maxLength":500,"pattern":".*\\\\S.*"},"type":{"allOf":[{"ref":"CatalogType"}]},"name":{"ref":"PriceName"},"billingCycle":{"ref":"Duration2"},"trialPeriod":{"ref":"PriceTrialDurationUpdate"},"taxMode":{"allOf":[{"ref":"TaxMode"}]},"unitPrice":{"allOf":[{"ref":"Money"}]},"unitPriceOverrides":{"type":"array","maxItems":250,"items":{"ref":"UnitPriceOverride"}},"quantity":{"allOf":[{"ref":"PriceQuantity"}]},"status":{"ref":"Status"},"customData":{"ref":"CustomData"}}}',
    ),
  ],

  [
    "TransactionPricingPreviewLineItemDiscount",
    parseRuntimeSchema(
      '{"type":"object","required":["discount","total","formattedTotal"],"properties":{"discount":{"allOf":[{"ref":"Discount"}]},"total":{"type":"string"},"formattedTotal":{"type":"string"}}}',
    ),
  ],

  [
    "TransactionPricingPreviewLineItem",
    parseRuntimeSchema(
      '{"type":"object","required":["price","quantity","taxRate","unitTotals","formattedUnitTotals","totals","formattedTotals","product","discounts"],"properties":{"price":{"allOf":[{"ref":"Price"}]},"quantity":{"type":"integer"},"taxRate":{"type":"string"},"unitTotals":{"allOf":[{"ref":"Totals"}]},"formattedUnitTotals":{"allOf":[{"ref":"Totals"}]},"totals":{"ref":"Totals"},"formattedTotals":{"allOf":[{"ref":"Totals"}]},"product":{"allOf":[{"ref":"Product"}]},"discounts":{"type":"array","items":{"ref":"TransactionPricingPreviewLineItemDiscount"}}}}',
    ),
  ],

  [
    "TransactionPricingPreviewDetails",
    parseRuntimeSchema(
      '{"type":"object","required":["lineItems"],"properties":{"lineItems":{"type":"array","items":{"ref":"TransactionPricingPreviewLineItem"}}}}',
    ),
  ],

  [
    "TransactionPricingPreviewResponse",
    parseRuntimeSchema(
      '{"type":"object","required":["customerId","addressId","businessId","currencyCode","discountId","address","customerIpAddress","details","availablePaymentMethods"],"properties":{"customerId":{"ref":"CustomerId"},"addressId":{"ref":"AddressId"},"businessId":{"ref":"BusinessId"},"currencyCode":{"ref":"CurrencyCode"},"discountId":{"ref":"DiscountId"},"address":{"ref":"AddressPreview"},"customerIpAddress":{"type":"string","nullable":true},"details":{"allOf":[{"ref":"TransactionPricingPreviewDetails"}]},"availablePaymentMethods":{"type":"array","items":{"ref":"PaymentMethodType"}}}}',
    ),
  ],

  [
    "TransactionPricingPreviewItem",
    parseRuntimeSchema(
      '{"type":"object","required":["quantity"],"properties":{"priceId":{"allOf":[{"ref":"PriceId"}]},"quantity":{"type":"integer","minimum":1}}}',
    ),
  ],

  [
    "TransactionPricingPreviewRequest",
    parseRuntimeSchema(
      '{"type":"object","required":["items"],"properties":{"customerId":{"ref":"CustomerId"},"addressId":{"ref":"AddressId"},"businessId":{"ref":"BusinessId"},"currencyCode":{"ref":"CurrencyCode"},"discountId":{"ref":"DiscountId"},"address":{"ref":"AddressPreview"},"customerIpAddress":{"type":"string","nullable":true},"items":{"type":"array","minItems":1,"maxItems":100,"items":{"ref":"TransactionPricingPreviewItem"}}}}',
    ),
  ],

  [
    "ProductIncludes",
    parseRuntimeSchema(
      '{"type":"object","required":["id","name","description","type","taxCategory","imageUrl","customData","status","importMeta","createdAt","updatedAt"],"properties":{"id":{"allOf":[{"ref":"ProductId"}]},"name":{"ref":"ProductName"},"description":{"type":"string","nullable":true,"maxLength":2048},"type":{"allOf":[{"ref":"CatalogType"}]},"taxCategory":{"ref":"TaxCategory"},"imageUrl":{"anyOf":[{"ref":"ImageUrl"},{"type":"null"},{"ref":"EmptyString"}]},"customData":{"ref":"CustomData"},"status":{"allOf":[{"ref":"Status"}]},"importMeta":{"ref":"ImportMeta"},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]},"prices":{"type":"array","items":{"ref":"Price"}}}}',
    ),
  ],

  [
    "ProductUpdate",
    parseRuntimeSchema(
      '{"type":"object","properties":{"name":{"type":"string","minLength":1,"maxLength":200,"pattern":".*\\\\S.*"},"description":{"type":"string","nullable":true,"maxLength":2048},"type":{"allOf":[{"ref":"CatalogType"}]},"taxCategory":{"ref":"TaxCategory"},"imageUrl":{"anyOf":[{"ref":"ImageUrl"},{"type":"null"},{"ref":"EmptyString"}]},"customData":{"ref":"CustomData"},"status":{"ref":"Status"}}}',
    ),
  ],

  [
    "ReportFilterAdjustments",
    parseRuntimeSchema(
      '{"type":"object","required":["name","operator","value"],"properties":{"name":{"allOf":[{"ref":"ReportFilterAdjustmentsName"}]},"operator":{"ref":"Operator"},"value":{"anyOf":[{"type":"array","items":{"ref":"AdjustmentStatus"}},{"type":"array","items":{"ref":"AdjustmentAction"}},{"ref":"Timestamp"},{"type":"string","format":"date"},{"type":"array","items":{"type":"string"}},{"type":"string"}]}}}',
    ),
  ],

  [
    "ReportAdjustmentsModel",
    parseRuntimeSchema(
      '{"type":"object","required":["id","status","rows","expiresAt","updatedAt","createdAt","type","filters"],"properties":{"id":{"allOf":[{"ref":"PaddleId"}]},"status":{"allOf":[{"ref":"ReportStatus"}]},"rows":{"type":"integer","nullable":true},"expiresAt":{"ref":"Timestamp"},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"type":{"allOf":[{"ref":"ReportTypeAdjustments"}]},"filters":{"type":"array","maxItems":10,"items":{"ref":"ReportFilterAdjustments"}}}}',
    ),
  ],

  [
    "ReportFilterTransactions",
    parseRuntimeSchema(
      '{"type":"object","required":["name","operator","value"],"properties":{"name":{"allOf":[{"ref":"ReportFilterTransactionsItemName"}]},"operator":{"ref":"Operator"},"value":{"anyOf":[{"type":"array","items":{"type":"string"}},{"type":"string"}]}}}',
    ),
  ],

  [
    "ReportTransactionsModel",
    parseRuntimeSchema(
      '{"type":"object","required":["id","status","rows","expiresAt","updatedAt","createdAt","type","filters"],"properties":{"id":{"allOf":[{"ref":"PaddleId"}]},"status":{"allOf":[{"ref":"ReportStatus"}]},"rows":{"type":"integer","nullable":true},"expiresAt":{"ref":"Timestamp"},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"type":{"allOf":[{"ref":"ReportTypeTransactions"}]},"filters":{"type":"array","maxItems":10,"items":{"ref":"ReportFilterTransactions"}}}}',
    ),
  ],

  [
    "ReportFilterProductsPrices",
    parseRuntimeSchema(
      '{"type":"object","required":["name","operator","value"],"properties":{"name":{"allOf":[{"ref":"ReportFilterProductsPricesName"}]},"operator":{"ref":"Operator"},"value":{"anyOf":[{"type":"array","items":{"type":"string"}},{"type":"string"}]}}}',
    ),
  ],

  [
    "ReportProductsPricesModel",
    parseRuntimeSchema(
      '{"type":"object","required":["id","status","rows","expiresAt","updatedAt","createdAt","type","filters"],"properties":{"id":{"allOf":[{"ref":"PaddleId"}]},"status":{"allOf":[{"ref":"ReportStatus"}]},"rows":{"type":"integer","nullable":true},"expiresAt":{"ref":"Timestamp"},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"type":{"allOf":[{"ref":"ReportTypeProductsPrices"}]},"filters":{"type":"array","maxItems":10,"items":{"ref":"ReportFilterProductsPrices"}}}}',
    ),
  ],

  [
    "ReportFilterDiscounts",
    parseRuntimeSchema(
      '{"type":"object","required":["name","operator","value"],"properties":{"name":{"allOf":[{"ref":"ReportFilterDiscountsItemName"}]},"operator":{"ref":"Operator"},"value":{"anyOf":[{"type":"array","items":{"type":"string"}},{"type":"string"}]}}}',
    ),
  ],

  [
    "ReportDiscountsModel",
    parseRuntimeSchema(
      '{"type":"object","required":["id","status","rows","expiresAt","updatedAt","createdAt","type","filters"],"properties":{"id":{"allOf":[{"ref":"PaddleId"}]},"status":{"allOf":[{"ref":"ReportStatus"}]},"rows":{"type":"integer","nullable":true},"expiresAt":{"ref":"Timestamp"},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"type":{"allOf":[{"ref":"ReportTypeDiscounts"}]},"filters":{"type":"array","maxItems":10,"items":{"ref":"ReportFilterDiscounts"}}}}',
    ),
  ],

  [
    "ReportFilterBalance",
    parseRuntimeSchema(
      '{"type":"object","required":["name","operator","value"],"properties":{"name":{"allOf":[{"ref":"ReportFilterBalanceName"}]},"operator":{"ref":"Operator"},"value":{"anyOf":[{"type":"array","items":{"type":"string"}},{"type":"string"}]}}}',
    ),
  ],

  [
    "ReportBalanceModel",
    parseRuntimeSchema(
      '{"type":"object","required":["id","status","rows","expiresAt","updatedAt","createdAt","type","filters"],"properties":{"id":{"allOf":[{"ref":"PaddleId"}]},"status":{"allOf":[{"ref":"ReportStatus"}]},"rows":{"type":"integer","nullable":true},"expiresAt":{"ref":"Timestamp"},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"type":{"allOf":[{"ref":"ReportTypeBalance"}]},"filters":{"type":"array","maxItems":10,"items":{"ref":"ReportFilterBalance"}}}}',
    ),
  ],

  [
    "ReportFilterReconciliation",
    parseRuntimeSchema(
      '{"type":"object","required":["name","operator","value"],"properties":{"name":{"allOf":[{"ref":"ReportFilterReconciliationName"}]},"operator":{"ref":"Operator"},"value":{"anyOf":[{"type":"array","items":{"type":"string"}},{"type":"string"},{"type":"array","items":{"ref":"BalanceMovementType"}}]}}}',
    ),
  ],

  [
    "ReportPayoutReconciliationModel",
    parseRuntimeSchema(
      '{"type":"object","required":["id","status","rows","expiresAt","updatedAt","createdAt","type","filters"],"properties":{"id":{"allOf":[{"ref":"PaddleId"}]},"status":{"allOf":[{"ref":"ReportStatus"}]},"rows":{"type":"integer","nullable":true},"expiresAt":{"ref":"Timestamp"},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"type":{"allOf":[{"ref":"ReportTypePayoutReconciliation"}]},"filters":{"type":"array","maxItems":10,"items":{"ref":"ReportFilterReconciliation"}}}}',
    ),
  ],

  [
    "ReportFilterCheckouts",
    parseRuntimeSchema(
      '{"type":"object","required":["name","operator","value"],"properties":{"name":{"allOf":[{"ref":"ReportFilterCheckoutsName"}]},"operator":{"ref":"Operator"},"value":{"anyOf":[{"type":"array","items":{"type":"string"}},{"type":"string"}]}}}',
    ),
  ],

  [
    "ReportCheckoutsModel",
    parseRuntimeSchema(
      '{"type":"object","required":["id","status","rows","expiresAt","updatedAt","createdAt","type","filters"],"properties":{"id":{"allOf":[{"ref":"PaddleId"}]},"status":{"allOf":[{"ref":"ReportStatus"}]},"rows":{"type":"integer","nullable":true},"expiresAt":{"ref":"Timestamp"},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"type":{"allOf":[{"ref":"ReportTypeCheckouts"}]},"filters":{"type":"array","maxItems":10,"items":{"ref":"ReportFilterCheckouts"}}}}',
    ),
  ],

  [
    "ReportAdjustmentsCreateModel",
    parseRuntimeSchema(
      '{"type":"object","required":["type"],"properties":{"type":{"allOf":[{"ref":"ReportTypeAdjustments"}]},"filters":{"type":"array","maxItems":10,"items":{"ref":"ReportFilterAdjustmentsCreate"}}}}',
    ),
  ],

  [
    "ReportTransactionsCreateModel",
    parseRuntimeSchema(
      '{"type":"object","required":["type"],"properties":{"type":{"allOf":[{"ref":"ReportTypeTransactions"}]},"filters":{"type":"array","maxItems":10,"items":{"ref":"ReportFilterTransactionsCreate"}}}}',
    ),
  ],

  [
    "ReportProductsPricesCreateModel",
    parseRuntimeSchema(
      '{"type":"object","required":["type"],"properties":{"type":{"allOf":[{"ref":"ReportTypeProductsPrices"}]},"filters":{"type":"array","maxItems":10,"items":{"ref":"ReportFilterProductsPricesCreate"}}}}',
    ),
  ],

  [
    "ReportDiscountsCreateModel",
    parseRuntimeSchema(
      '{"type":"object","required":["type"],"properties":{"type":{"allOf":[{"ref":"ReportTypeDiscounts"}]},"filters":{"type":"array","maxItems":10,"items":{"ref":"ReportFilterDiscountsCreate"}}}}',
    ),
  ],

  [
    "ReportBalanceCreateModel",
    parseRuntimeSchema(
      '{"type":"object","required":["type"],"properties":{"type":{"allOf":[{"ref":"ReportTypeBalance"}]},"filters":{"type":"array","maxItems":10,"items":{"ref":"ReportFilterBalanceCreate"}}}}',
    ),
  ],

  [
    "ReportPayoutReconciliationCreateModel",
    parseRuntimeSchema(
      '{"type":"object","required":["type"],"properties":{"type":{"allOf":[{"ref":"ReportTypePayoutReconciliation"}]},"filters":{"type":"array","maxItems":10,"items":{"ref":"ReportFilterReconciliationCreate"}}}}',
    ),
  ],
];

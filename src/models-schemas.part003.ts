import type { RuntimeSchema } from "./models-schema-types";

const parseRuntimeSchema = (source: string): RuntimeSchema => JSON.parse(source) as RuntimeSchema;

export const modelSchemasPart003: readonly (readonly [string, RuntimeSchema])[] = [
  [
    "ReportCheckoutsCreateModel",
    parseRuntimeSchema(
      '{"type":"object","required":["type"],"properties":{"type":{"allOf":[{"ref":"ReportTypeCheckouts"}]},"filters":{"type":"array","maxItems":10,"items":{"ref":"ReportFilterCheckoutsCreate"}}}}',
    ),
  ],

  [
    "GetReportCsvData",
    parseRuntimeSchema(
      '{"type":"object","required":["url"],"properties":{"url":{"type":"string"}}}',
    ),
  ],

  [
    "GetReportCsvResponse",
    parseRuntimeSchema(
      '{"type":"object","required":["meta","data"],"properties":{"meta":{"ref":"Meta"},"data":{"ref":"GetReportCsvData"}}}',
    ),
  ],

  [
    "SimulationType",
    parseRuntimeSchema(
      '{"type":"object","required":["name","label","description","group","type","events"],"properties":{"name":{"type":"string"},"label":{"type":"string"},"description":{"type":"string"},"group":{"type":"string"},"type":{"allOf":[{"ref":"SimulationKind"}]},"events":{"type":"array","items":{"ref":"EventTypeName"}}}}',
    ),
  ],

  ["SimulationId", parseRuntimeSchema('{"type":"string","pattern":"^ntfsim_[a-z\\\\d]{26}$"}')],

  [
    "SimulationStandardEventsModel",
    parseRuntimeSchema(
      '{"type":"object","required":["id","status","notificationSettingId","name","type","payload","config","lastRunAt","createdAt","updatedAt"],"properties":{"id":{"ref":"SimulationId"},"status":{"allOf":[{"ref":"Status"}]},"notificationSettingId":{"allOf":[{"ref":"NotificationSettingId"}]},"name":{"type":"string"},"type":{"allOf":[{"ref":"EventTypeName"}]},"payload":{"ref":"SimulationPayload"},"config":{"type":"null"},"lastRunAt":{"ref":"Timestamp"},"createdAt":{"ref":"CreatedAt"},"updatedAt":{"ref":"UpdatedAt"}}}',
    ),
  ],

  [
    "SimulationConfigSubscriptionCancellationEntities",
    parseRuntimeSchema(
      '{"type":"object","required":["subscriptionId"],"properties":{"subscriptionId":{"ref":"SubscriptionId"}}}',
    ),
  ],

  [
    "SimulationConfigSubscriptionCancellationOptions",
    parseRuntimeSchema(
      '{"type":"object","required":["effectiveFrom","hasPastDueTransaction"],"properties":{"effectiveFrom":{"allOf":[{"ref":"SimulationConfigSubscriptionCancellationOptionsEffectiveFrom"}]},"hasPastDueTransaction":{"type":"boolean"}}}',
    ),
  ],

  [
    "SimulationConfigSubscriptionCancellation",
    parseRuntimeSchema(
      '{"type":"object","required":["entities","options"],"properties":{"entities":{"allOf":[{"ref":"SimulationConfigSubscriptionCancellationEntities"}]},"options":{"allOf":[{"ref":"SimulationConfigSubscriptionCancellationOptions"}]}}}',
    ),
  ],

  [
    "SubscriptionItemWithPriceId",
    parseRuntimeSchema(
      '{"type":"object","required":["quantity","priceId"],"properties":{"quantity":{"type":"integer","minimum":1},"priceId":{"allOf":[{"ref":"PriceId"}]}}}',
    ),
  ],

  [
    "SimulationConfigEntitiesSubscriptionCreation",
    parseRuntimeSchema(
      '{"type":"object","required":["customerId","addressId","businessId","paymentMethodId","discountId","transactionId","items"],"properties":{"customerId":{"ref":"CustomerId"},"addressId":{"ref":"AddressId"},"businessId":{"ref":"BusinessId"},"paymentMethodId":{"ref":"PaymentMethodId"},"discountId":{"ref":"DiscountId"},"transactionId":{"ref":"TransactionId"},"items":{"type":"array","nullable":true,"items":{"ref":"SubscriptionItemWithPriceId"}}}}',
    ),
  ],

  [
    "SimulationConfigSubscriptionCreationOptions",
    parseRuntimeSchema(
      '{"type":"object","required":["customerSimulatedAs","businessSimulatedAs","discountSimulatedAs"],"properties":{"customerSimulatedAs":{"allOf":[{"ref":"SimulationConfigSubscriptionCreationOptionsCustomerSimulatedAs"}]},"businessSimulatedAs":{"allOf":[{"ref":"SimulationConfigSubscriptionCreationOptionsBusinessSimulatedAs"}]},"discountSimulatedAs":{"allOf":[{"ref":"SimulationConfigSubscriptionCreationOptionsDiscountSimulatedAs"}]}}}',
    ),
  ],

  [
    "SimulationConfigSubscriptionCreation",
    parseRuntimeSchema(
      '{"type":"object","required":["entities","options"],"properties":{"entities":{"allOf":[{"ref":"SimulationConfigEntitiesSubscriptionCreation"}]},"options":{"allOf":[{"ref":"SimulationConfigSubscriptionCreationOptions"}]}}}',
    ),
  ],

  [
    "SimulationConfigSubscriptionPauseEntities",
    parseRuntimeSchema(
      '{"type":"object","required":["subscriptionId"],"properties":{"subscriptionId":{"ref":"SubscriptionId"}}}',
    ),
  ],

  [
    "SimulationConfigSubscriptionPauseOptions",
    parseRuntimeSchema(
      '{"type":"object","required":["effectiveFrom","hasPastDueTransaction"],"properties":{"effectiveFrom":{"allOf":[{"ref":"SimulationConfigSubscriptionPauseOptionsEffectiveFrom"}]},"hasPastDueTransaction":{"type":"boolean"}}}',
    ),
  ],

  [
    "SimulationConfigSubscriptionPause",
    parseRuntimeSchema(
      '{"type":"object","required":["entities","options"],"properties":{"entities":{"allOf":[{"ref":"SimulationConfigSubscriptionPauseEntities"}]},"options":{"allOf":[{"ref":"SimulationConfigSubscriptionPauseOptions"}]}}}',
    ),
  ],

  [
    "SimulationConfigSubscriptionRenewalEntities",
    parseRuntimeSchema(
      '{"type":"object","required":["subscriptionId"],"properties":{"subscriptionId":{"ref":"SubscriptionId"}}}',
    ),
  ],

  [
    "SimulationConfigOptionsPayment",
    parseRuntimeSchema(
      '{"type":"object","required":["paymentOutcome","dunningExhaustedAction"],"properties":{"paymentOutcome":{"allOf":[{"ref":"SimulationConfigOptionsPaymentPaymentOutcome"}]},"dunningExhaustedAction":{"ref":"SimulationConfigOptionsPaymentDunningExhaustedAction"}}}',
    ),
  ],

  [
    "SimulationConfigSubscriptionRenewal",
    parseRuntimeSchema(
      '{"type":"object","required":["entities","options"],"properties":{"entities":{"allOf":[{"ref":"SimulationConfigSubscriptionRenewalEntities"}]},"options":{"allOf":[{"ref":"SimulationConfigOptionsPayment"}]}}}',
    ),
  ],

  [
    "SimulationConfigSubscriptionResumeEntities",
    parseRuntimeSchema(
      '{"type":"object","required":["subscriptionId"],"properties":{"subscriptionId":{"ref":"SubscriptionId"}}}',
    ),
  ],

  [
    "SimulationConfigSubscriptionResume",
    parseRuntimeSchema(
      '{"type":"object","required":["entities","options"],"properties":{"entities":{"allOf":[{"ref":"SimulationConfigSubscriptionResumeEntities"}]},"options":{"allOf":[{"ref":"SimulationConfigOptionsPayment"}]}}}',
    ),
  ],

  [
    "SimulationScenarioConfig",
    parseRuntimeSchema(
      '{"type":"object","required":["subscriptionCancellation","subscriptionCreation","subscriptionPause","subscriptionRenewal","subscriptionResume"],"properties":{"subscriptionCancellation":{"ref":"SimulationConfigSubscriptionCancellation"},"subscriptionCreation":{"ref":"SimulationConfigSubscriptionCreation"},"subscriptionPause":{"ref":"SimulationConfigSubscriptionPause"},"subscriptionRenewal":{"ref":"SimulationConfigSubscriptionRenewal"},"subscriptionResume":{"ref":"SimulationConfigSubscriptionResume"}}}',
    ),
  ],

  [
    "SimulationScenarioEventsModel",
    parseRuntimeSchema(
      '{"type":"object","required":["id","status","notificationSettingId","name","type","payload","config","lastRunAt","createdAt","updatedAt"],"properties":{"id":{"ref":"SimulationId"},"status":{"allOf":[{"ref":"Status"}]},"notificationSettingId":{"allOf":[{"ref":"NotificationSettingId"}]},"name":{"type":"string"},"type":{"allOf":[{"ref":"SimulationScenarioEventsType"}]},"payload":{"type":"null"},"config":{"ref":"SimulationScenarioConfig"},"lastRunAt":{"ref":"Timestamp"},"createdAt":{"ref":"CreatedAt"},"updatedAt":{"ref":"UpdatedAt"}}}',
    ),
  ],

  [
    "SimulationStandardEventsCreate",
    parseRuntimeSchema(
      '{"type":"object","required":["notificationSettingId","name","type"],"properties":{"notificationSettingId":{"allOf":[{"ref":"NotificationSettingId"}]},"name":{"type":"string"},"type":{"allOf":[{"ref":"EventTypeName"}]},"payload":{"ref":"SimulationPayload"}}}',
    ),
  ],

  [
    "SubscriptionItemCreateWithPriceId",
    parseRuntimeSchema(
      '{"type":"object","required":["quantity","priceId"],"properties":{"quantity":{"type":"integer","minimum":1},"priceId":{"allOf":[{"ref":"PriceId"}]}}}',
    ),
  ],

  [
    "SimulationConfigEntitiesSubscriptionCreationItems",
    parseRuntimeSchema(
      '{"type":"object","properties":{"customerId":{"ref":"CustomerId"},"addressId":{"ref":"AddressId"},"businessId":{"ref":"BusinessId"},"paymentMethodId":{"ref":"PaymentMethodId"},"discountId":{"ref":"DiscountId"},"items":{"type":"array","minItems":1,"maxItems":100,"items":{"ref":"SubscriptionItemCreateWithPriceId"}},"transactionId":{"type":"null"}}}',
    ),
  ],

  [
    "SimulationScenarioEventsCreate",
    parseRuntimeSchema(
      '{"type":"object","required":["notificationSettingId","name","type"],"properties":{"notificationSettingId":{"allOf":[{"ref":"NotificationSettingId"}]},"name":{"type":"string"},"type":{"allOf":[{"ref":"SimulationScenarioEventsType"}]},"config":{"allOf":[{"ref":"SimulationScenarioCreateConfig"}]}}}',
    ),
  ],

  [
    "SimulationRunId",
    parseRuntimeSchema('{"type":"string","pattern":"^ntfsimrun_[a-z\\\\d]{26}$"}'),
  ],

  [
    "SimulationEventId",
    parseRuntimeSchema('{"type":"string","pattern":"^ntfsimevt_[a-z\\\\d]{26}$"}'),
  ],

  [
    "SimulationEventRequest",
    parseRuntimeSchema(
      '{"type":"object","required":["body"],"properties":{"body":{"type":"string"}}}',
    ),
  ],

  [
    "SimulationEventResponse",
    parseRuntimeSchema(
      '{"type":"object","required":["body","statusCode"],"properties":{"body":{"type":"string"},"statusCode":{"type":"number"}}}',
    ),
  ],

  [
    "SimulationEvent",
    parseRuntimeSchema(
      '{"type":"object","required":["id","status","eventType","payload","request","response","createdAt","updatedAt"],"properties":{"id":{"allOf":[{"ref":"SimulationEventId"}]},"status":{"allOf":[{"ref":"SimulationEventStatus"}]},"eventType":{"allOf":[{"ref":"EventTypeName"}]},"payload":{"allOf":[{"ref":"SimulationPayload"}]},"request":{"ref":"SimulationEventRequest"},"response":{"ref":"SimulationEventResponse"},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]}}}',
    ),
  ],

  [
    "SimulationRunSingleEventIncludesModel",
    parseRuntimeSchema(
      '{"type":"object","required":["id","status","createdAt","updatedAt","type"],"properties":{"id":{"allOf":[{"ref":"SimulationRunId"}]},"status":{"ref":"SimulationRunStatus"},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]},"type":{"allOf":[{"ref":"EventTypeName"}]},"events":{"type":"array","items":{"ref":"SimulationEvent"}}}}',
    ),
  ],

  [
    "SimulationRunScenarioIncludesModel",
    parseRuntimeSchema(
      '{"type":"object","required":["id","status","createdAt","updatedAt","type"],"properties":{"id":{"allOf":[{"ref":"SimulationRunId"}]},"status":{"ref":"SimulationRunStatus"},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]},"type":{"allOf":[{"ref":"SimulationScenarioEventsType"}]},"events":{"type":"array","items":{"ref":"SimulationEvent"}}}}',
    ),
  ],

  [
    "SimulationRunSingleEventModel",
    parseRuntimeSchema(
      '{"type":"object","required":["id","status","createdAt","updatedAt","type"],"properties":{"id":{"allOf":[{"ref":"SimulationRunId"}]},"status":{"ref":"SimulationRunStatus"},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]},"type":{"allOf":[{"ref":"EventTypeName"}]}}}',
    ),
  ],

  [
    "SimulationRunScenarioModel",
    parseRuntimeSchema(
      '{"type":"object","required":["id","status","createdAt","updatedAt","type"],"properties":{"id":{"allOf":[{"ref":"SimulationRunId"}]},"status":{"ref":"SimulationRunStatus"},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]},"type":{"allOf":[{"ref":"SimulationScenarioEventsType"}]}}}',
    ),
  ],

  [
    "SubscriptionHistoryId",
    parseRuntimeSchema('{"type":"string","pattern":"^subhis_[a-z\\\\d]{26}$"}'),
  ],

  [
    "SubscriptionHistoryGroupId",
    parseRuntimeSchema('{"type":"string","pattern":"^subhisgrp_[a-z\\\\d]{26}$"}'),
  ],

  [
    "Actor",
    parseRuntimeSchema(
      '{"type":"object","required":["type","id"],"properties":{"type":{"allOf":[{"ref":"ActorType"}]},"id":{"type":"string","nullable":true}}}',
    ),
  ],

  [
    "SubscriptionHistoryDetailSubscriptionActivated",
    parseRuntimeSchema(
      '{"type":"object","required":["action","status","firstBilledAt","nextBilledAt","currentBillingPeriod","transactionId"],"properties":{"action":{"type":"string"},"status":{"allOf":[{"ref":"StatusSubscription"}]},"firstBilledAt":{"ref":"Timestamp"},"nextBilledAt":{"ref":"Timestamp"},"currentBillingPeriod":{"allOf":[{"ref":"TimePeriod"}]},"transactionId":{"allOf":[{"ref":"TransactionId"}]}}}',
    ),
  ],

  [
    "SubscriptionHistoryDetailSubscriptionAddressUpdated",
    parseRuntimeSchema(
      '{"type":"object","required":["action","address"],"properties":{"action":{"type":"string"},"address":{"allOf":[{"ref":"Address"}]}}}',
    ),
  ],

  [
    "SubscriptionHistoryDetailSubscriptionBillingCycleUpdated",
    parseRuntimeSchema(
      '{"type":"object","required":["action","billingCycle","currentBillingPeriod","nextBilledAt"],"properties":{"action":{"type":"string"},"billingCycle":{"allOf":[{"ref":"Duration2"}]},"currentBillingPeriod":{"allOf":[{"ref":"TimePeriod"}]},"nextBilledAt":{"ref":"Timestamp"}}}',
    ),
  ],

  [
    "SubscriptionHistoryDetailSubscriptionBillingDateUpdated",
    parseRuntimeSchema(
      '{"type":"object","required":["action","nextBilledAt","currentBillingPeriod","transactionId","prorationBillingMode"],"properties":{"action":{"type":"string"},"nextBilledAt":{"ref":"Timestamp"},"currentBillingPeriod":{"allOf":[{"ref":"TimePeriod"}]},"transactionId":{"ref":"TransactionId"},"prorationBillingMode":{"allOf":[{"ref":"SubscriptionUpdateProrationBillingMode"}]}}}',
    ),
  ],

  [
    "SubscriptionHistoryDetailSubscriptionBillingDetailsUpdated",
    parseRuntimeSchema(
      '{"type":"object","required":["action","billingDetails"],"properties":{"action":{"type":"string"},"billingDetails":{"allOf":[{"ref":"BillingDetails"}]}}}',
    ),
  ],

  [
    "SubscriptionHistoryDetailSubscriptionBusinessAdded",
    parseRuntimeSchema(
      '{"type":"object","required":["action","business"],"properties":{"action":{"type":"string"},"business":{"allOf":[{"ref":"Business"}]}}}',
    ),
  ],

  [
    "SubscriptionHistoryDetailSubscriptionBusinessRemoved",
    parseRuntimeSchema(
      '{"type":"object","required":["action","business"],"properties":{"action":{"type":"string"},"business":{"allOf":[{"ref":"Business"}]}}}',
    ),
  ],

  [
    "SubscriptionHistoryDetailSubscriptionBusinessUpdated",
    parseRuntimeSchema(
      '{"type":"object","required":["action","business"],"properties":{"action":{"type":"string"},"business":{"allOf":[{"ref":"Business"}]}}}',
    ),
  ],

  [
    "SubscriptionHistoryDetailSubscriptionCanceled",
    parseRuntimeSchema(
      '{"type":"object","required":["action","effectiveFrom"],"properties":{"action":{"type":"string"},"effectiveFrom":{"ref":"SubscriptionHistoryCanceledEffectiveFrom"}}}',
    ),
  ],

  [
    "SubscriptionHistoryDetailSubscriptionCollectionModeUpdated",
    parseRuntimeSchema(
      '{"type":"object","required":["action","collectionMode"],"properties":{"action":{"type":"string"},"collectionMode":{"allOf":[{"ref":"CollectionMode"}]}}}',
    ),
  ],

  [
    "SubscriptionHistoryDetailSubscriptionConsentRequirementGranted",
    parseRuntimeSchema(
      '{"type":"object","required":["action","consentRequirement"],"properties":{"action":{"type":"string"},"consentRequirement":{"allOf":[{"ref":"SubscriptionConsentRequirement"}]}}}',
    ),
  ],

  [
    "SubscriptionHistoryDetailItem",
    parseRuntimeSchema(
      '{"type":"object","required":["price","quantity"],"properties":{"price":{"allOf":[{"ref":"Price"}]},"quantity":{"type":"integer"}}}',
    ),
  ],

  [
    "SubscriptionHistoryDiscount",
    parseRuntimeSchema(
      '{"type":"object","required":["discount","type","startsAt","endsAt"],"properties":{"discount":{"allOf":[{"ref":"Discount"}]},"type":{"allOf":[{"ref":"SubscriptionHistoryDiscountType"}]},"startsAt":{"allOf":[{"ref":"Timestamp"}]},"endsAt":{"ref":"Timestamp"}}}',
    ),
  ],

  [
    "SubscriptionHistoryDetailSubscriptionCreated",
    parseRuntimeSchema(
      '{"type":"object","required":["action","status","collectionMode","billingDetails","customer","address","business","currencyCode","currentBillingPeriod","billingCycle","items","customData","discount","hasPaymentMethod"],"properties":{"action":{"type":"string"},"status":{"ref":"StatusSubscription"},"collectionMode":{"ref":"CollectionMode"},"billingDetails":{"ref":"BillingDetails"},"customer":{"ref":"Customer"},"address":{"ref":"Address"},"business":{"ref":"Business"},"currencyCode":{"ref":"CurrencyCode"},"currentBillingPeriod":{"ref":"TimePeriod"},"billingCycle":{"ref":"Duration2"},"items":{"type":"array","nullable":true,"items":{"ref":"SubscriptionHistoryDetailItem"}},"customData":{"ref":"CustomData"},"discount":{"ref":"SubscriptionHistoryDiscount"},"hasPaymentMethod":{"type":"boolean","nullable":true}}}',
    ),
  ],

  [
    "SubscriptionHistoryDetailSubscriptionCurrencyUpdated",
    parseRuntimeSchema(
      '{"type":"object","required":["action","currencyCode"],"properties":{"action":{"type":"string"},"currencyCode":{"allOf":[{"ref":"CurrencyCode"}]}}}',
    ),
  ],

  [
    "SubscriptionHistoryDetailSubscriptionCustomDataUpdated",
    parseRuntimeSchema(
      '{"type":"object","required":["action","customData"],"properties":{"action":{"type":"string"},"customData":{"ref":"CustomData"}}}',
    ),
  ],

  [
    "SubscriptionHistoryDetailSubscriptionCustomerUpdated",
    parseRuntimeSchema(
      '{"type":"object","required":["action","customer"],"properties":{"action":{"type":"string"},"customer":{"allOf":[{"ref":"Customer"}]}}}',
    ),
  ],

  [
    "SubscriptionHistoryDetailSubscriptionDiscountAdded",
    parseRuntimeSchema(
      '{"type":"object","required":["action","discount"],"properties":{"action":{"type":"string"},"discount":{"allOf":[{"ref":"SubscriptionHistoryDiscount"}]}}}',
    ),
  ],

  [
    "SubscriptionHistoryDetailSubscriptionDiscountExpired",
    parseRuntimeSchema(
      '{"type":"object","required":["action","discount"],"properties":{"action":{"type":"string"},"discount":{"allOf":[{"ref":"SubscriptionHistoryDiscount"}]}}}',
    ),
  ],

  [
    "SubscriptionHistoryDetailSubscriptionDiscountRemoved",
    parseRuntimeSchema(
      '{"type":"object","required":["action","discount"],"properties":{"action":{"type":"string"},"discount":{"allOf":[{"ref":"SubscriptionHistoryDiscount"}]}}}',
    ),
  ],

  [
    "SubscriptionHistoryItemUpdateSummary",
    parseRuntimeSchema(
      '{"type":"object","required":["quantityDelta"],"properties":{"quantityDelta":{"type":"integer"}}}',
    ),
  ],

  [
    "SubscriptionHistoryDetailSubscriptionItemAdded",
    parseRuntimeSchema(
      '{"type":"object","required":["action","price","quantity","updateSummary","prorationBillingMode","onPaymentFailure","transactionId"],"properties":{"action":{"type":"string"},"price":{"allOf":[{"ref":"Price"}]},"quantity":{"type":"integer"},"updateSummary":{"allOf":[{"ref":"SubscriptionHistoryItemUpdateSummary"}]},"prorationBillingMode":{"allOf":[{"ref":"SubscriptionUpdateProrationBillingMode"}]},"onPaymentFailure":{"allOf":[{"ref":"SubscriptionOnPaymentFailure"}]},"transactionId":{"ref":"TransactionId"}}}',
    ),
  ],

  [
    "SubscriptionHistoryDetailSubscriptionItemQuantityUpdated",
    parseRuntimeSchema(
      '{"type":"object","required":["action","price","quantity","updateSummary","prorationBillingMode","onPaymentFailure","transactionId"],"properties":{"action":{"type":"string"},"price":{"allOf":[{"ref":"Price"}]},"quantity":{"type":"integer"},"updateSummary":{"allOf":[{"ref":"SubscriptionHistoryItemUpdateSummary"}]},"prorationBillingMode":{"allOf":[{"ref":"SubscriptionUpdateProrationBillingMode"}]},"onPaymentFailure":{"allOf":[{"ref":"SubscriptionOnPaymentFailure"}]},"transactionId":{"ref":"TransactionId"}}}',
    ),
  ],

  [
    "SubscriptionHistoryDetailSubscriptionItemRemoved",
    parseRuntimeSchema(
      '{"type":"object","required":["action","price","quantity","updateSummary","prorationBillingMode","onPaymentFailure","transactionId"],"properties":{"action":{"type":"string"},"price":{"allOf":[{"ref":"Price"}]},"quantity":{"type":"integer"},"updateSummary":{"allOf":[{"ref":"SubscriptionHistoryItemUpdateSummary"}]},"prorationBillingMode":{"allOf":[{"ref":"SubscriptionUpdateProrationBillingMode"}]},"onPaymentFailure":{"allOf":[{"ref":"SubscriptionOnPaymentFailure"}]},"transactionId":{"ref":"TransactionId"}}}',
    ),
  ],

  [
    "SubscriptionHistoryDetailSubscriptionOneOffChargeApplied",
    parseRuntimeSchema(
      '{"type":"object","required":["action","effectiveFrom","items","onPaymentFailure","transactionId"],"properties":{"action":{"type":"string"},"effectiveFrom":{"allOf":[{"ref":"SubscriptionHistoryOneOffChargeAppliedEffectiveFrom"}]},"items":{"type":"array","items":{"ref":"SubscriptionHistoryDetailItem"}},"onPaymentFailure":{"allOf":[{"ref":"SubscriptionOnPaymentFailure"}]},"transactionId":{"ref":"TransactionId"}}}',
    ),
  ],

  [
    "SubscriptionHistoryDetailSubscriptionPastDue",
    parseRuntimeSchema(
      '{"type":"object","required":["action","status","transactionId"],"properties":{"action":{"type":"string"},"status":{"allOf":[{"ref":"StatusSubscription"}]},"transactionId":{"allOf":[{"ref":"TransactionId"}]}}}',
    ),
  ],

  [
    "SubscriptionHistoryDetailSubscriptionPaused",
    parseRuntimeSchema(
      '{"type":"object","required":["action","effectiveFrom","status"],"properties":{"action":{"type":"string"},"effectiveFrom":{"allOf":[{"ref":"SubscriptionHistoryPausedEffectiveFrom"}]},"status":{"allOf":[{"ref":"StatusSubscription"}]}}}',
    ),
  ],

  [
    "SubscriptionHistoryDetailSubscriptionPaymentAttempted",
    parseRuntimeSchema(
      '{"type":"object","required":["action","operation","transactionId"],"properties":{"action":{"type":"string"},"operation":{"allOf":[{"ref":"SubscriptionHistoryPaymentAttemptedOperation"}]},"transactionId":{"allOf":[{"ref":"TransactionId"}]}}}',
    ),
  ],

  [
    "SubscriptionHistoryDetailSubscriptionPaymentMethodAdded",
    parseRuntimeSchema(
      '{"type":"object","required":["action"],"properties":{"action":{"type":"string"}}}',
    ),
  ],

  [
    "SubscriptionHistoryDetailSubscriptionPaymentMethodRemoved",
    parseRuntimeSchema(
      '{"type":"object","required":["action"],"properties":{"action":{"type":"string"}}}',
    ),
  ],

  [
    "SubscriptionHistoryDetailSubscriptionPaymentMethodUpdated",
    parseRuntimeSchema(
      '{"type":"object","required":["action"],"properties":{"action":{"type":"string"}}}',
    ),
  ],

  [
    "SubscriptionHistoryDetailSubscriptionRenewed",
    parseRuntimeSchema(
      '{"type":"object","required":["action","nextBilledAt","currentBillingPeriod","transactionId"],"properties":{"action":{"type":"string"},"nextBilledAt":{"allOf":[{"ref":"Timestamp"}]},"currentBillingPeriod":{"allOf":[{"ref":"TimePeriod"}]},"transactionId":{"allOf":[{"ref":"TransactionId"}]}}}',
    ),
  ],

  [
    "SubscriptionHistoryDetailSubscriptionResumed",
    parseRuntimeSchema(
      '{"type":"object","required":["action","status","onResume"],"properties":{"action":{"type":"string"},"status":{"allOf":[{"ref":"StatusSubscription"}]},"onResume":{"allOf":[{"ref":"SubscriptionOnResume"}]}}}',
    ),
  ],

  [
    "SubscriptionHistoryDetailSubscriptionScheduledChangeAdded",
    parseRuntimeSchema(
      '{"type":"object","required":["action","scheduledChange"],"properties":{"action":{"type":"string"},"scheduledChange":{"allOf":[{"ref":"SubscriptionScheduledChange"}]}}}',
    ),
  ],

  [
    "SubscriptionHistoryDetailSubscriptionScheduledChangeRemoved",
    parseRuntimeSchema(
      '{"type":"object","required":["action","scheduledChange"],"properties":{"action":{"type":"string"},"scheduledChange":{"allOf":[{"ref":"SubscriptionScheduledChange"}]}}}',
    ),
  ],

  [
    "SubscriptionHistoryDetailSubscriptionScheduledChangeUpdated",
    parseRuntimeSchema(
      '{"type":"object","required":["action","scheduledChange"],"properties":{"action":{"type":"string"},"scheduledChange":{"allOf":[{"ref":"SubscriptionScheduledChange"}]}}}',
    ),
  ],

  [
    "SubscriptionHistory",
    parseRuntimeSchema(
      '{"type":"object","required":["id","groupId","subscriptionId","occurredAt","source","actor","reason","detail"],"properties":{"id":{"allOf":[{"ref":"SubscriptionHistoryId"}]},"groupId":{"allOf":[{"ref":"SubscriptionHistoryGroupId"}]},"subscriptionId":{"allOf":[{"ref":"SubscriptionId"}]},"occurredAt":{"allOf":[{"ref":"Timestamp"}]},"source":{"allOf":[{"ref":"ActionSource"}]},"actor":{"allOf":[{"ref":"Actor"}]},"reason":{"allOf":[{"ref":"SubscriptionHistoryReason"}]},"detail":{"allOf":[{"ref":"SubscriptionHistoryDetail"}]}}}',
    ),
  ],

  [
    "SubscriptionIncludes",
    parseRuntimeSchema(
      '{"type":"object","required":["id","status","customerId","addressId","businessId","currencyCode","createdAt","updatedAt","startedAt","firstBilledAt","nextBilledAt","pausedAt","canceledAt","discount","collectionMode","billingDetails","currentBillingPeriod","billingCycle","scheduledChange","managementUrls","items","customData","importMeta","consentRequirements"],"properties":{"id":{"allOf":[{"ref":"SubscriptionId"}]},"status":{"allOf":[{"ref":"StatusSubscription"}]},"customerId":{"allOf":[{"ref":"CustomerId"}]},"addressId":{"allOf":[{"ref":"AddressId"}]},"businessId":{"ref":"BusinessId"},"currencyCode":{"allOf":[{"ref":"CurrencyCode"}]},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]},"startedAt":{"ref":"Timestamp"},"firstBilledAt":{"ref":"Timestamp"},"nextBilledAt":{"ref":"Timestamp"},"pausedAt":{"ref":"Timestamp"},"canceledAt":{"ref":"Timestamp"},"discount":{"ref":"SubscriptionDiscount"},"collectionMode":{"allOf":[{"ref":"CollectionMode"}]},"billingDetails":{"ref":"BillingDetails"},"currentBillingPeriod":{"ref":"TimePeriod"},"billingCycle":{"allOf":[{"ref":"Duration2"}]},"scheduledChange":{"ref":"SubscriptionScheduledChange"},"managementUrls":{"allOf":[{"ref":"SubscriptionManagementUrls"}]},"items":{"type":"array","minItems":1,"maxItems":100,"items":{"ref":"ItemSubscription"}},"customData":{"ref":"CustomData"},"importMeta":{"ref":"ImportMetaSubscription"},"consentRequirements":{"type":"array","items":{"ref":"SubscriptionConsentRequirement"}},"nextTransaction":{"ref":"SubscriptionNextTransaction"},"recurringTransactionDetails":{"allOf":[{"ref":"TransactionPreviewDetails"}]}}}',
    ),
  ],

  [
    "Subscription",
    parseRuntimeSchema(
      '{"type":"object","required":["id","status","customerId","addressId","businessId","currencyCode","createdAt","updatedAt","startedAt","firstBilledAt","nextBilledAt","pausedAt","canceledAt","discount","collectionMode","billingDetails","currentBillingPeriod","billingCycle","scheduledChange","managementUrls","items","customData","importMeta","consentRequirements"],"properties":{"id":{"allOf":[{"ref":"SubscriptionId"}]},"status":{"allOf":[{"ref":"StatusSubscription"}]},"customerId":{"allOf":[{"ref":"CustomerId"}]},"addressId":{"allOf":[{"ref":"AddressId"}]},"businessId":{"ref":"BusinessId"},"currencyCode":{"allOf":[{"ref":"CurrencyCode"}]},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]},"startedAt":{"ref":"Timestamp"},"firstBilledAt":{"ref":"Timestamp"},"nextBilledAt":{"ref":"Timestamp"},"pausedAt":{"ref":"Timestamp"},"canceledAt":{"ref":"Timestamp"},"discount":{"ref":"SubscriptionDiscount"},"collectionMode":{"allOf":[{"ref":"CollectionMode"}]},"billingDetails":{"ref":"BillingDetails"},"currentBillingPeriod":{"ref":"TimePeriod"},"billingCycle":{"allOf":[{"ref":"Duration2"}]},"scheduledChange":{"ref":"SubscriptionScheduledChange"},"managementUrls":{"allOf":[{"ref":"SubscriptionManagementUrls"}]},"items":{"type":"array","minItems":1,"maxItems":100,"items":{"ref":"ItemSubscription"}},"customData":{"ref":"CustomData"},"importMeta":{"ref":"ImportMetaSubscription"},"consentRequirements":{"type":"array","items":{"ref":"SubscriptionConsentRequirement"}}}}',
    ),
  ],

  [
    "BillingDetailsCreate",
    parseRuntimeSchema(
      '{"type":"object","required":["paymentTerms"],"properties":{"enableCheckout":{"type":"boolean"},"purchaseOrderNumber":{"type":"string","maxLength":100},"additionalInformation":{"type":"string","nullable":true,"maxLength":1500},"paymentTerms":{"allOf":[{"ref":"Duration2"}]}}}',
    ),
  ],

  [
    "AddressPreviewCreate",
    parseRuntimeSchema(
      '{"type":"object","required":["countryCode"],"properties":{"postalCode":{"type":"string","nullable":true,"maxLength":200},"countryCode":{"allOf":[{"ref":"CountryCode"}]}}}',
    ),
  ],

  [
    "SubscriptionUpdateDiscount",
    parseRuntimeSchema(
      '{"type":"object","required":["id","effectiveFrom"],"properties":{"id":{"ref":"DiscountId"},"effectiveFrom":{"allOf":[{"ref":"EffectiveFrom"}]}}}',
    ),
  ],

  [
    "BillingDetailsUpdate",
    parseRuntimeSchema(
      '{"type":"object","properties":{"enableCheckout":{"type":"boolean"},"purchaseOrderNumber":{"type":"string","maxLength":100},"additionalInformation":{"type":"string","nullable":true,"maxLength":1500},"paymentTerms":{"allOf":[{"ref":"Duration2"}]}}}',
    ),
  ],

  [
    "SubscriptionUpdateItem",
    parseRuntimeSchema(
      '{"type":"object","required":["priceId"],"properties":{"priceId":{"allOf":[{"ref":"PriceId"}]},"quantity":{"type":"number","minimum":1}}}',
    ),
  ],

  [
    "SubscriptionItemCreateWithPrice",
    parseRuntimeSchema(
      '{"type":"object","required":["quantity","price"],"properties":{"quantity":{"type":"integer","minimum":1},"price":{"allOf":[{"ref":"TransactionPriceCreateWithProductId"}]}}}',
    ),
  ],

  [
    "TransactionSubscriptionProductCreate",
    parseRuntimeSchema(
      '{"type":"object","required":["name","taxCategory"],"properties":{"name":{"type":"string","minLength":1,"maxLength":200},"description":{"type":"string","nullable":true,"maxLength":2048},"taxCategory":{"ref":"TaxCategory"},"imageUrl":{"anyOf":[{"ref":"ImageUrl"},{"type":"null"},{"ref":"EmptyString"}]},"customData":{"ref":"CustomData"}}}',
    ),
  ],

  [
    "TransactionPriceCreateWithProduct",
    parseRuntimeSchema(
      '{"type":"object","required":["description","unitPrice","product"],"properties":{"description":{"type":"string","minLength":2,"maxLength":500},"name":{"type":"string","nullable":true,"minLength":1,"maxLength":150},"billingCycle":{"ref":"Duration2"},"trialPeriod":{"ref":"Duration2"},"taxMode":{"allOf":[{"ref":"TaxMode"}]},"unitPrice":{"allOf":[{"ref":"Money"}]},"unitPriceOverrides":{"type":"array","maxItems":250,"items":{"ref":"UnitPriceOverride"}},"quantity":{"allOf":[{"ref":"PriceQuantity"}]},"customData":{"ref":"CustomData"},"product":{"allOf":[{"ref":"TransactionSubscriptionProductCreate"}]}}}',
    ),
  ],

  [
    "SubscriptionItemCreateWithPriceAndProduct",
    parseRuntimeSchema(
      '{"type":"object","required":["quantity","price"],"properties":{"quantity":{"type":"integer","minimum":1},"price":{"allOf":[{"ref":"TransactionPriceCreateWithProduct"}]}}}',
    ),
  ],

  [
    "SubscriptionUpdate",
    parseRuntimeSchema(
      '{"type":"object","properties":{"customerId":{"allOf":[{"ref":"CustomerId"}]},"addressId":{"allOf":[{"ref":"AddressId"}]},"businessId":{"ref":"BusinessId"},"currencyCode":{"allOf":[{"ref":"CurrencyCode"}]},"nextBilledAt":{"allOf":[{"ref":"Timestamp"}]},"discount":{"ref":"SubscriptionUpdateDiscount"},"collectionMode":{"allOf":[{"ref":"CollectionMode"}]},"billingDetails":{"ref":"BillingDetailsUpdate"},"scheduledChange":{"type":"null"},"items":{"type":"array","minItems":1,"maxItems":100,"items":{"ref":"SubscriptionUpdateItems"}},"customData":{"ref":"CustomData"},"prorationBillingMode":{"ref":"SubscriptionUpdateProrationBillingMode"},"onPaymentFailure":{"allOf":[{"ref":"SubscriptionOnPaymentFailure"}]}}}',
    ),
  ],

  [
    "SubscriptionResumeOnDate",
    parseRuntimeSchema(
      '{"type":"object","required":["effectiveFrom"],"properties":{"effectiveFrom":{"allOf":[{"ref":"Timestamp"}]},"onResume":{"allOf":[{"ref":"SubscriptionOnResume"}]}}}',
    ),
  ],

  [
    "SubscriptionResumeImmediately",
    parseRuntimeSchema(
      '{"type":"object","required":["effectiveFrom"],"properties":{"effectiveFrom":{"ref":"EffectiveFromImmediately"},"onResume":{"allOf":[{"ref":"SubscriptionOnResume"}]}}}',
    ),
  ],

  [
    "TransactionAdjustmentsTotalsIncludeBreakdown",
    parseRuntimeSchema(
      '{"type":"object","required":["credit","refund","chargeback"],"properties":{"credit":{"type":"string"},"refund":{"type":"string"},"chargeback":{"type":"string"}}}',
    ),
  ],

  [
    "TransactionAdjustmentsTotalsInclude",
    parseRuntimeSchema(
      '{"type":"object","required":["subtotal","tax","total","fee","retainedFee","earnings","breakdown","currencyCode"],"properties":{"subtotal":{"type":"string"},"tax":{"type":"string"},"total":{"type":"string"},"fee":{"type":"string"},"retainedFee":{"type":"string"},"earnings":{"type":"string"},"breakdown":{"allOf":[{"ref":"TransactionAdjustmentsTotalsIncludeBreakdown"}]},"currencyCode":{"allOf":[{"ref":"CurrencyCode"}]}}}',
    ),
  ],

  [
    "SubscriptionTransactionIncludes",
    parseRuntimeSchema(
      '{"type":"object","required":["id","status","customerId","addressId","businessId","customData","currencyCode","origin","subscriptionId","invoiceId","invoiceNumber","collectionMode","discountId","billingDetails","billingPeriod","items","details","payments","checkout","createdAt","updatedAt","billedAt","revisedAt","adjustments","availablePaymentMethods"],"properties":{"id":{"allOf":[{"ref":"TransactionId"}]},"status":{"ref":"TransactionStatus"},"customerId":{"ref":"CustomerId"},"addressId":{"ref":"AddressId"},"businessId":{"ref":"BusinessId"},"customData":{"ref":"CustomData"},"currencyCode":{"allOf":[{"ref":"CurrencyCode"}]},"origin":{"allOf":[{"ref":"TransactionOrigin"}]},"subscriptionId":{"ref":"SubscriptionId"},"invoiceId":{"type":"string","nullable":true,"pattern":"^inv_[a-z\\\\d]{26}$"},"invoiceNumber":{"ref":"DocumentNumber"},"collectionMode":{"allOf":[{"ref":"CollectionMode"}]},"discountId":{"ref":"DiscountId"},"billingDetails":{"ref":"BillingDetails"},"billingPeriod":{"ref":"TimePeriod"},"items":{"type":"array","minItems":1,"maxItems":100,"items":{"ref":"TransactionItem"}},"details":{"allOf":[{"ref":"TransactionDetails"}]},"payments":{"type":"array","items":{"ref":"TransactionPaymentAttempt"}},"checkout":{"ref":"TransactionCheckout"},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]},"billedAt":{"ref":"Timestamp"},"revisedAt":{"ref":"Timestamp"},"customer":{"allOf":[{"ref":"Customer"}]},"address":{"allOf":[{"ref":"Address"}]},"business":{"allOf":[{"ref":"Business"}]},"discount":{"allOf":[{"ref":"Discount"}]},"adjustments":{"type":"array","items":{"ref":"Adjustment"}},"adjustmentsTotals":{"allOf":[{"ref":"TransactionAdjustmentsTotalsInclude"}]},"availablePaymentMethods":{"type":"array","items":{"ref":"PaymentMethodType"}}}}',
    ),
  ],

  [
    "UpdateSummaryResult",
    parseRuntimeSchema(
      '{"type":"object","required":["action","amount","currencyCode"],"properties":{"action":{"allOf":[{"ref":"UpdateSummaryResultAction"}]},"amount":{"type":"string"},"currencyCode":{"allOf":[{"ref":"CurrencyCode"}]}}}',
    ),
  ],

  [
    "UpdateSummary",
    parseRuntimeSchema(
      '{"type":"object","required":["credit","charge","result"],"properties":{"credit":{"allOf":[{"ref":"Money"}]},"charge":{"allOf":[{"ref":"Money"}]},"result":{"allOf":[{"ref":"UpdateSummaryResult"}]}}}',
    ),
  ],

  [
    "SubscriptionPreview",
    parseRuntimeSchema(
      '{"type":"object","required":["status","customerId","addressId","businessId","currencyCode","createdAt","updatedAt","startedAt","firstBilledAt","nextBilledAt","pausedAt","canceledAt","discount","collectionMode","billingDetails","currentBillingPeriod","billingCycle","scheduledChange","managementUrls","items","customData","immediateTransaction","nextTransaction","recurringTransactionDetails","updateSummary","importMeta","consentRequirements"],"properties":{"status":{"allOf":[{"ref":"StatusSubscription"}]},"customerId":{"allOf":[{"ref":"CustomerId"}]},"addressId":{"allOf":[{"ref":"AddressId"}]},"businessId":{"ref":"BusinessId"},"currencyCode":{"allOf":[{"ref":"CurrencyCode"}]},"createdAt":{"allOf":[{"ref":"CreatedAt"}]},"updatedAt":{"allOf":[{"ref":"UpdatedAt"}]},"startedAt":{"ref":"Timestamp"},"firstBilledAt":{"ref":"Timestamp"},"nextBilledAt":{"ref":"Timestamp"},"pausedAt":{"ref":"Timestamp"},"canceledAt":{"ref":"Timestamp"},"discount":{"ref":"SubscriptionDiscount"},"collectionMode":{"allOf":[{"ref":"CollectionMode"}]},"billingDetails":{"ref":"BillingDetails"},"currentBillingPeriod":{"ref":"TimePeriod"},"billingCycle":{"allOf":[{"ref":"Duration2"}]},"scheduledChange":{"ref":"SubscriptionScheduledChange"},"managementUrls":{"allOf":[{"ref":"SubscriptionManagementUrls"}]},"items":{"type":"array","minItems":1,"maxItems":100,"items":{"ref":"ItemSubscription"}},"customData":{"ref":"CustomData"},"immediateTransaction":{"ref":"SubscriptionNextTransaction"},"nextTransaction":{"ref":"SubscriptionNextTransaction"},"recurringTransactionDetails":{"allOf":[{"ref":"TransactionPreviewDetails"}]},"updateSummary":{"ref":"UpdateSummary"},"importMeta":{"ref":"ImportMetaSubscription"},"consentRequirements":{"type":"array","items":{"ref":"SubscriptionConsentRequirement"}}}}',
    ),
  ],

  [
    "SubscriptionItemCreateWithPriceIdModel",
    parseRuntimeSchema(
      '{"type":"object","required":["quantity","priceId"],"properties":{"quantity":{"type":"integer","minimum":1},"priceId":{"allOf":[{"ref":"PriceId"}]}}}',
    ),
  ],

  [
    "SubscriptionChargeCreateWithPriceInternalPriceModel",
    parseRuntimeSchema(
      '{"type":"object","required":["productId","description","unitPrice"],"properties":{"productId":{"allOf":[{"ref":"ProductId"}]},"description":{"type":"string","minLength":2,"maxLength":200},"name":{"type":"string","nullable":true,"minLength":1,"maxLength":50},"taxMode":{"allOf":[{"ref":"TaxMode"}]},"unitPrice":{"allOf":[{"ref":"Money"}]},"unitPriceOverrides":{"type":"array","items":{"ref":"UnitPriceOverride"}},"quantity":{"allOf":[{"ref":"PriceQuantity"}]},"customData":{"ref":"CustomData"}}}',
    ),
  ],

  [
    "SubscriptionChargeCreateWithPriceModel",
    parseRuntimeSchema(
      '{"type":"object","required":["quantity","price"],"properties":{"quantity":{"type":"integer","minimum":1},"price":{"allOf":[{"ref":"SubscriptionChargeCreateWithPriceInternalPriceModel"}]}}}',
    ),
  ],

  [
    "SubscriptionChargeCreateWithPriceAndProductPrice",
    parseRuntimeSchema(
      '{"type":"object","required":["description","unitPrice","product"],"properties":{"description":{"type":"string","minLength":2,"maxLength":200},"name":{"type":"string","nullable":true,"minLength":1,"maxLength":50},"taxMode":{"allOf":[{"ref":"TaxMode"}]},"unitPrice":{"allOf":[{"ref":"Money"}]},"unitPriceOverrides":{"type":"array","items":{"ref":"UnitPriceOverride"}},"quantity":{"allOf":[{"ref":"PriceQuantity"}]},"customData":{"ref":"CustomData"},"product":{"allOf":[{"ref":"TransactionSubscriptionProductCreate"}]}}}',
    ),
  ],
];

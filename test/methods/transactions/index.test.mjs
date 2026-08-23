import assert from "node:assert/strict";
import test from "node:test";

import {
  argumentsFor,
  bodyParams,
  echoedKeys,
  expectedResponses,
  matchesBytes,
  matchesExpected,
  matchesPagedExpected,
  routeFor,
  startMockServer,
} from "../../helpers/mock-sdk.mjs";
import { configureClient } from "../../../dist/client.js";
import {
  listTransactions,
  createTransaction,
  getTransaction,
  updateTransaction,
} from "../../../dist/methods/transactions/index.js";

// Assigned once the mock server has a port. Declared at module scope because
// the call map below is built here too, and a config-first SDK's call
// expressions reference `config` as their first argument — a `const` inside
// the test body would leave those references unresolved at call time.
let config;

// operationId → how to call that method with a resolved argument bag. This is
// the generated part: it encodes each method's real signature (argument order
// for positional style, the params object otherwise).
const CALL = {
  listTransactions: {
    route: "listTransactions",
    mediaType: null,
    invoke: (bag) =>
      listTransactions(config, {
        after: bag["after"],
        billedAt: bag["billed_at"],
        collectionMode: bag["collection_mode"],
        createdAt: bag["created_at"],
        customerId: bag["customer_id"],
        id: bag["id"],
        include: bag["include"],
        invoiceNumber: bag["invoice_number"],
        orderBy: bag["order_by"],
        origin: bag["origin"],
        perPage: bag["per_page"],
        skipCount: bag["Skip-Count"],
        status: bag["status"],
        subscriptionId: bag["subscription_id"],
        updatedAt: bag["updated_at"],
      }),
  },
  createTransaction: {
    route: "createTransaction",
    mediaType: "application/json",
    invoke: (bag) =>
      createTransaction(config, { ...bodyParams(bag.__body), include: bag["include"] }),
  },
  getTransaction: {
    route: "getTransaction",
    mediaType: null,
    invoke: (bag) =>
      getTransaction(config, { include: bag["include"], transactionId: bag["transaction_id"] }),
  },
  updateTransaction: {
    route: "updateTransaction",
    mediaType: "application/json",
    invoke: (bag) =>
      updateTransaction(config, {
        ...bodyParams(bag.__body),
        include: bag["include"],
        transactionId: bag["transaction_id"],
      }),
  },
};

test("transactions/index methods reach the mock server and decode its responses", async (t) => {
  const mock = await startMockServer();
  config = configureClient({ baseUrl: mock.baseUrl });
  void config;
  try {
    for (const [methodName, entry] of Object.entries(CALL)) {
      await t.test(methodName, async () => {
        const route = routeFor(entry.route);
        assert.ok(route, `no mock route for ${entry.route}`);

        const invoked = entry.invoke(argumentsFor(route, entry.mediaType));
        let response;
        let streamed = false;
        if (invoked?.[Symbol.asyncIterator]) {
          streamed = true;
          const events = [];
          // An auto-paginating method is an async generator over a static
          // mock: an example carrying has_more: true would never terminate.
          for await (const event of invoked) {
            events.push(event);
            if (events.length >= 50) break;
          }
          response = events.length === 1 ? events[0] : events;
        } else {
          response = await invoked;
        }

        const expected = expectedResponses(route);
        if (expected.length > 0) {
          assert.ok(
            expected.some(
              (mode) =>
                matchesBytes(response, mode) ||
                matchesExpected(response, mode.example, echoedKeys(route)) ||
                (streamed && matchesPagedExpected(response, mode.example, echoedKeys(route))),
            ),
            `${methodName} decoded a response matching none of its declared 2xx examples`,
          );
        }
      });
    }
  } finally {
    mock.stop();
  }
});

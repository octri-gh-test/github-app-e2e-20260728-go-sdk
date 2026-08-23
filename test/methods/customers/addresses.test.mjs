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
  listAddresses,
  createAddress,
  getAddress,
  updateAddress,
} from "../../../dist/methods/customers/addresses.js";

// Assigned once the mock server has a port. Declared at module scope because
// the call map below is built here too, and a config-first SDK's call
// expressions reference `config` as their first argument — a `const` inside
// the test body would leave those references unresolved at call time.
let config;

// operationId → how to call that method with a resolved argument bag. This is
// the generated part: it encodes each method's real signature (argument order
// for positional style, the params object otherwise).
const CALL = {
  listAddresses: {
    route: "listAddresses",
    mediaType: null,
    invoke: (bag) =>
      listAddresses(config, {
        after: bag["after"],
        customerId: bag["customer_id"],
        id: bag["id"],
        orderBy: bag["order_by"],
        perPage: bag["per_page"],
        search: bag["search"],
        skipCount: bag["Skip-Count"],
        status: bag["status"],
      }),
  },
  createAddress: {
    route: "createAddress",
    mediaType: "application/json",
    invoke: (bag) =>
      createAddress(config, { ...bodyParams(bag.__body), customerId: bag["customer_id"] }),
  },
  getAddress: {
    route: "getAddress",
    mediaType: null,
    invoke: (bag) =>
      getAddress(config, { addressId: bag["address_id"], customerId: bag["customer_id"] }),
  },
  updateAddress: {
    route: "updateAddress",
    mediaType: "application/json",
    invoke: (bag) =>
      updateAddress(config, {
        ...bodyParams(bag.__body),
        addressId: bag["address_id"],
        customerId: bag["customer_id"],
      }),
  },
};

test("customers/addresses methods reach the mock server and decode its responses", async (t) => {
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

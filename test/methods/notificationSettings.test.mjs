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
} from "../helpers/mock-sdk.mjs";
import { configureClient } from "../../dist/client.js";
import {
  listNotificationSettings,
  createNotificationSetting,
  getNotificationSetting,
  updateNotificationSetting,
  deleteNotificationSetting,
} from "../../dist/methods/notificationSettings.js";

// Assigned once the mock server has a port. Declared at module scope because
// the call map below is built here too, and a config-first SDK's call
// expressions reference `config` as their first argument — a `const` inside
// the test body would leave those references unresolved at call time.
let config;

// operationId → how to call that method with a resolved argument bag. This is
// the generated part: it encodes each method's real signature (argument order
// for positional style, the params object otherwise).
const CALL = {
  listNotificationSettings: {
    route: "listNotificationSettings",
    mediaType: null,
    invoke: (bag) =>
      listNotificationSettings(config, {
        active: bag["active"],
        after: bag["after"],
        orderBy: bag["order_by"],
        perPage: bag["per_page"],
        skipCount: bag["Skip-Count"],
        trafficSource: bag["traffic_source"],
      }),
  },
  createNotificationSetting: {
    route: "createNotificationSetting",
    mediaType: "application/json",
    invoke: (bag) => createNotificationSetting(config, { ...bodyParams(bag.__body) }),
  },
  getNotificationSetting: {
    route: "getNotificationSetting",
    mediaType: null,
    invoke: (bag) =>
      getNotificationSetting(config, { notificationSettingId: bag["notification_setting_id"] }),
  },
  updateNotificationSetting: {
    route: "updateNotificationSetting",
    mediaType: "application/json",
    invoke: (bag) =>
      updateNotificationSetting(config, {
        ...bodyParams(bag.__body),
        notificationSettingId: bag["notification_setting_id"],
      }),
  },
  deleteNotificationSetting: {
    route: "deleteNotificationSetting",
    mediaType: null,
    invoke: (bag) =>
      deleteNotificationSetting(config, { notificationSettingId: bag["notification_setting_id"] }),
  },
};

test("notificationSettings methods reach the mock server and decode its responses", async (t) => {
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

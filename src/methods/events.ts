import { EventTypeName } from "../types/shared-event";
import { Event } from "../types/events";
import { PaginatedMeta } from "../types/shared";
import type { ClientConfig } from "../client";
import { queryValue, sdkRequest, serializeHeaders } from "../client";
import { validateRange } from "../validation";

export interface ListEventsParams {
  after?: string;
  perPage?: number;
  orderBy?: string;
  eventType?: EventTypeName[];
  skipCount?: string;
}

/**
 * List events
 *
 * Returns a paginated list of events that have occurred in the last 90 days. Use the query parameters to page through results. Events older than 90 days aren't retained. This is sometimes referred to as "the event stream."
 *
 * @param after - Return entities after the specified Paddle ID when working with
 *   paginated endpoints. Used in the `meta.pagination.next` URL in responses for
 *   list operations.
 * @param perPage - Set how many entities are returned per page. Paddle returns
 *   the maximum number of results if a number greater than the maximum is
 *   requested. Check `meta.pagination.per_page` in the response to see how many
 *   were returned. Default: `50`; Maximum: `200`.
 * @param orderBy - Order returned entities by the specified field and direction
 *   (`[ASC]` or `[DESC]`). For example, `?order_by=id[ASC]`. Valid fields for
 *   ordering: `id` (for `event_id`).
 * @param eventType - Return events that match the specified event type. Use a
 *   comma-separated list to specify multiple event types.
 * @param skipCount - Set to `true` to skip the count query on list operations.
 *   When set, `meta.pagination.estimated_total` returns `-1` instead of an exact
 *   count.
 */
export async function listEvents(
  config: ClientConfig,
  { after, perPage, orderBy, eventType, skipCount }: ListEventsParams,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  data: Event[];
  /**
   * Information about this response.
   */
  meta: PaginatedMeta;
}> {
  if (perPage != null) {
    validateRange("per_page", perPage, { max: 200 });
  }

  const _resp = await sdkRequest<{
    data: Event[];
    /**
     * Information about this response.
     */
    meta: PaginatedMeta;
  }>({
    method: "GET",
    path: `/events`,
    operationId: "listEvents",
    responseDecoder: "json",
    query: {
      after: queryValue(after, "form", false),
      per_page: queryValue(perPage, "form", false),
      order_by: queryValue(orderBy, "form", false),
      event_type: queryValue(eventType, "form", false),
    },
    headers: serializeHeaders({ "Skip-Count": skipCount }),
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export class EventsNamespace {
  constructor(private readonly _config: ClientConfig) {}

  /**
   * List events
   *
   * Returns a paginated list of events that have occurred in the last 90 days. Use the query parameters to page through results. Events older than 90 days aren't retained. This is sometimes referred to as "the event stream."
   */
  list(
    params: ListEventsParams,
    requestOptions?: { signal?: AbortSignal },
  ): ReturnType<typeof listEvents> {
    return listEvents(this._config, params, requestOptions);
  }
}

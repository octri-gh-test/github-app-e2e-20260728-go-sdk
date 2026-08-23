import { EventType } from "../types/shared-event";
import { Meta } from "../types/shared";
import type { ClientConfig } from "../client";
import { sdkRequest } from "../client";

/**
 * List events types
 *
 * Returns a list of event types. The response is not paginated.
 */
export async function listEventTypes(
  config: ClientConfig,
  requestOptions?: { signal?: AbortSignal },
): Promise<{
  data: EventType[];
  /**
   * Information about this response.
   */
  meta: Meta;
}> {
  const _resp = await sdkRequest<{
    data: EventType[];
    /**
     * Information about this response.
     */
    meta: Meta;
  }>({
    method: "GET",
    path: `/event-types`,
    operationId: "listEventTypes",
    responseDecoder: "json",
    config,
    signal: requestOptions?.signal,
  });
  return _resp.data;
}

export class EventTypesNamespace {
  constructor(private readonly _config: ClientConfig) {}

  /**
   * List events types
   *
   * Returns a list of event types. The response is not paginated.
   */
  list(requestOptions?: { signal?: AbortSignal }): ReturnType<typeof listEventTypes> {
    return listEventTypes(this._config, requestOptions);
  }
}

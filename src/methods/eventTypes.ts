import { EventType } from "../types/shared-event";
import { Meta } from "../types/shared";
import { sdkRequest } from "../client";

/**
 * List events types
 *
 * Returns a list of event types. The response is not paginated.
 */
export async function listEventTypes(): Promise<{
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
  });
  return _resp.data;
}

import { EventType } from "../types/shared-event";
import { Meta } from "../types/shared";
/**
 * List events types
 *
 * Returns a list of event types. The response is not paginated.
 */
export declare function listEventTypes(): Promise<{
    data: EventType[];
    /**
     * Information about this response.
     */
    meta: Meta;
}>;

import { ClientToken, ClientTokenCreate, ClientTokenUpdate, ClientTokensStatusQuery } from "../types/client-tokens";
import { Meta, PaginatedMeta } from "../types/shared";
export interface ListClientTokensParams {
    after?: string;
    perPage?: number;
    orderBy?: string;
    status?: ClientTokensStatusQuery[];
}
/**
 * List client-side tokens
 *
 * Returns a paginated list of client-side tokens. Use the query parameters to
 * [page through
 * results](https://developer.paddle.com/api-reference/about/pagination).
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
 *   ordering: `id`.
 * @param status - Return entities that match the specified status. Use a
 *   comma-separated list to specify multiple status values.
 */
export declare function listClientTokens({ after, perPage, orderBy, status }: ListClientTokensParams): Promise<{
    data: ClientToken[];
    /**
     * Information about this response.
     */
    meta: PaginatedMeta;
}>;
export type CreateClientTokenParams = ClientTokenCreate & {};
/**
 * Create a client-side token
 *
 * Creates a new client-side token. If successful, your response includes a copy of
 * the new client-side token entity.
 *
 * @param name - Short name of this client-side token. Typically unique and
 *   human-identifiable.
 */
export declare function createClientToken({ name, description }: CreateClientTokenParams): Promise<{
    /**
     * Represents a client-side token entity.
     */
    data: ClientToken;
    /**
     * Information about this response.
     */
    meta: Meta;
}>;
export interface GetClientTokenParams {
    clientTokenId: string;
}
/**
 * Get a client-side token
 *
 * Returns a client-side token using its ID.
 *
 * @param clientTokenId - Paddle ID of the client-side token entity.
 */
export declare function getClientToken({ clientTokenId }: GetClientTokenParams): Promise<{
    /**
     * Represents a client-side token entity.
     */
    data: ClientToken;
    /**
     * Information about this response.
     */
    meta: Meta;
}>;
export type UpdateClientTokenParams = ClientTokenUpdate & {
    clientTokenId: string;
};
/**
 * Update a client-side token
 *
 * Updates a client-side token using its ID. You can revoke a client-side token by
 * changing its `status` to `revoked`. Client-side tokens that are revoked can't be
 * updated to `active`. If successful, your response includes a copy of the updated
 * client-side token entity.
 *
 * @param clientTokenId - Paddle ID of the client-side token entity.
 */
export declare function updateClientToken({ clientTokenId, status }: UpdateClientTokenParams): Promise<{
    /**
     * Represents a client-side token entity.
     */
    data: ClientToken;
    /**
     * Information about this response.
     */
    meta: Meta;
}>;

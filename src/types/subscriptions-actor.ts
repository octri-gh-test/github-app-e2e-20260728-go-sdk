/**
 * Details about the actor that performed an action.
 */
export interface Actor {
  /**
   * The type of actor that performed this action.
   */
  type: ActorType;
  /**
   * The ID of the actor in relation to the `type`. `null` where the type of actor doesn't have an ID.
   */
  id: string | null;
}

export type ActorType =
  | "customer"
  | "user"
  | "api_key"
  | "paddle_staff"
  | "publisher"
  | "system"
  | (string & {});

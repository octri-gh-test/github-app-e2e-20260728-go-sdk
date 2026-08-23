import type { WireSchema } from "./client";
import { wireSchemasPart1 } from "./wireSchemasPart1";
import { wireSchemasPart2 } from "./wireSchemasPart2";
import { wireSchemasPart3 } from "./wireSchemasPart3";
import { wireSchemasPart4 } from "./wireSchemasPart4";
import { wireSchemasPart5 } from "./wireSchemasPart5";
import { wireSchemasPart6 } from "./wireSchemasPart6";

/**
 * Wire-format field maps: idiomatic SDK property name → { wire: <JSON key> }
 * (with `type` for nested models, `fields` for inline object properties).
 * Consumed by `toWire`/`fromWire` in `./client` to translate request and
 * response payloads. One entry per model whose JSON keys differ from their
 * idiomatic SDK names, or that nests one.
 */
export const wireSchemas: Record<string, WireSchema> = {
  ...wireSchemasPart1,
  ...wireSchemasPart2,
  ...wireSchemasPart3,
  ...wireSchemasPart4,
  ...wireSchemasPart5,
  ...wireSchemasPart6,
};

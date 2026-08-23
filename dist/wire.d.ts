import type { WireSchema } from "./client";
/**
 * Wire-format field maps: idiomatic SDK property name → { wire: <JSON key> }
 * (with `type` for nested models). Consumed by `toWire`/`fromWire` in
 * `./client` to translate request and response payloads. One entry per model
 * whose JSON keys differ from their idiomatic SDK names, or that nests one.
 */
export declare const wireSchemas: Record<string, WireSchema>;

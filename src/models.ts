import { fromWire, toWire } from "./client";
import { modelRuntime } from "./models-runtime";

export const modelConstructionStyle = "typed-record" as const;

export * from "./models.part001";

export * from "./models.part002";

export * from "./models.part003";

export * from "./models.part004";

/** Serializes a constructed model using the generated wire-name mapping. */
export function serializeModel<T>(value: T, typeName: string): unknown {
  return toWire(modelRuntime.validate(value, typeName), typeName);
}

/** Decodes and validates a wire model through the generated public surface. */
export function deserializeModel<T>(value: unknown, typeName: string): T {
  return modelRuntime.validate<T>(fromWire(value, typeName) as T, typeName);
}

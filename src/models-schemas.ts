import type { RuntimeSchema } from "./models-schema-types";

import { modelSchemasPart001 } from "./models-schemas.part001";

import { modelSchemasPart002 } from "./models-schemas.part002";

import { modelSchemasPart003 } from "./models-schemas.part003";

import { modelSchemasPart004 } from "./models-schemas.part004";

export const modelSchemas: Readonly<Record<string, RuntimeSchema>> = Object.fromEntries([
  ...modelSchemasPart001,

  ...modelSchemasPart002,

  ...modelSchemasPart003,

  ...modelSchemasPart004,
]);

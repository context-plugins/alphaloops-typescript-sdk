import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Bipd = {
  classCode?: string | null;
  classDescription?: string | null;
  maximumDollarLimit?: number | null;
  underlyingDollarLimit?: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bipdSchema: Schema<Bipd> = s.object<Bipd>(
  {
    classCode: s.optionalNullable(s.string()),
    classDescription: s.optionalNullable(s.string()),
    maximumDollarLimit: s.optionalNullable(s.int()),
    underlyingDollarLimit: s.optionalNullable(s.int()),
    _keysMap: {
      classCode: "class_code",
      classDescription: "class_description",
      maximumDollarLimit: "maximum_dollar_limit",
      underlyingDollarLimit: "underlying_dollar_limit",
    },
  },
  { additionalProperties: s.json() },
);

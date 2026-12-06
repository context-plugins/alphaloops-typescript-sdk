import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Violation = {
  violationCode?: string;
  description?: string;
  oos?: boolean;
  unitType?: string;
  basicCategory?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const violationSchema: Schema<Violation> = s.object<Violation>(
  {
    violationCode: s.optional(s.string()),
    description: s.optional(s.string()),
    oos: s.optional(s.boolean()),
    unitType: s.optional(s.string()),
    basicCategory: s.optional(s.string()),
    _keysMap: {
      violationCode: "violation_code",
      unitType: "unit_type",
      basicCategory: "basic_category",
    },
  },
  { additionalProperties: s.json() },
);

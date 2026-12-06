import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Boxplot = {
  min?: number;
  p10?: number;
  p25?: number;
  p50?: number;
  p75?: number;
  p90?: number;
  max?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const boxplotSchema: Schema<Boxplot> = s.object<Boxplot>(
  {
    min: s.optional(s.float64()),
    p10: s.optional(s.float64()),
    p25: s.optional(s.float64()),
    p50: s.optional(s.float64()),
    p75: s.optional(s.float64()),
    p90: s.optional(s.float64()),
    max: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);

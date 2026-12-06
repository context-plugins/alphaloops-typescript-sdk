import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Categories = {
  score?: number | null;
  grade?: string | null;
  method?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const categoriesSchema: Schema<Categories> = s.object<Categories>(
  {
    score: s.optionalNullable(s.float64()),
    grade: s.optionalNullable(s.string()),
    method: s.optionalNullable(s.string()),
  },
  { additionalProperties: s.json() },
);

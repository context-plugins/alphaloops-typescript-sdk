import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Location = {
  city?: string | null;
  state?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const locationSchema: Schema<Location> = s.object<Location>(
  {
    city: s.optionalNullable(s.string()),
    state: s.optionalNullable(s.string()),
  },
  { additionalProperties: s.json() },
);

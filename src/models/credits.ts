import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Credits = {
  remaining?: number;
  total?: number;
  used?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const creditsSchema: Schema<Credits> = s.object<Credits>(
  {
    remaining: s.optional(s.int()),
    total: s.optional(s.int()),
    used: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);

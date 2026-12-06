import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vinResultSchema, type VinResult } from "./vin-result.js";

export type VinsResponse = {
  /** Unique VIN count after normalization */
  requested?: number;
  results?: VinResult[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vinsResponseSchema: Schema<VinsResponse> = s.object<VinsResponse>(
  {
    requested: s.optional(s.int()),
    results: s.optional(s.array(s.lazy(() => vinResultSchema))),
  },
  { additionalProperties: s.json() },
);

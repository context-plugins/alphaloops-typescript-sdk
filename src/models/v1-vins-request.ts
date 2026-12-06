import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V1VinsRequest = {
  /** Array of VINs to look up (max 100) */
  vins: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1VinsRequestSchema: Schema<V1VinsRequest> = s.object<V1VinsRequest>(
  {
    vins: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);

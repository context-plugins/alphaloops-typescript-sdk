import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OverviewResponse = {
  dotNumber?: string;
  overview?: string;
  highlights?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const overviewResponseSchema: Schema<OverviewResponse> = s.object<OverviewResponse>(
  {
    dotNumber: s.optional(s.string()),
    overview: s.optional(s.string()),
    highlights: s.optional(s.array(s.string())),
    _keysMap: {
      dotNumber: "dot_number",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SimilarCarrier = {
  dotNumber?: string;
  legalName?: string;
  state?: string | null;
  powerUnits?: number | null;
  similarityScore?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const similarCarrierSchema: Schema<SimilarCarrier> = s.object<SimilarCarrier>(
  {
    dotNumber: s.optional(s.string()),
    legalName: s.optional(s.string()),
    state: s.optionalNullable(s.string()),
    powerUnits: s.optionalNullable(s.int()),
    similarityScore: s.optional(s.float64()),
    _keysMap: {
      dotNumber: "dot_number",
      legalName: "legal_name",
      powerUnits: "power_units",
      similarityScore: "similarity_score",
    },
  },
  { additionalProperties: s.json() },
);

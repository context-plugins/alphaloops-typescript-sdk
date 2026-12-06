import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CarrierSearchResult = {
  dotNumber?: string;
  legalName?: string;
  dbaName?: string | null;
  physicalCity?: string;
  physicalState?: string;
  /** Match confidence score 0.0–1.0 */
  confidence?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const carrierSearchResultSchema: Schema<CarrierSearchResult> = s.object<CarrierSearchResult>(
  {
    dotNumber: s.optional(s.string()),
    legalName: s.optional(s.string()),
    dbaName: s.optionalNullable(s.string()),
    physicalCity: s.optional(s.string()),
    physicalState: s.optional(s.string()),
    confidence: s.optional(s.float64()),
    _keysMap: {
      dotNumber: "dot_number",
      legalName: "legal_name",
      dbaName: "dba_name",
      physicalCity: "physical_city",
      physicalState: "physical_state",
    },
  },
  { additionalProperties: s.json() },
);

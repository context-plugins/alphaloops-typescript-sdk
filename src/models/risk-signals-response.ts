import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { locationSchema, type Location } from "./location.js";
import { signalsSchema, type Signals } from "./signals.js";

export type RiskSignalsResponse = {
  dotNumber?: string;
  carrierName?: string | null;
  location?: Location;
  /** AI-generated 0–10 risk score */
  riskScore?: number | null;
  /** CRITICAL, HIGH, MEDIUM, LOW, CLEAR, or UNKNOWN */
  riskLevel?: string;
  summary?: string | null;
  generatedAt?: Date | null;
  cached?: boolean | null;
  /**
   * False when the upstream summary service was unavailable and a carrier-stored fallback was used.
   */
  summaryAvailable?: boolean;
  signals?: Signals;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const riskSignalsResponseSchema: Schema<RiskSignalsResponse> = s.object<RiskSignalsResponse>(
  {
    dotNumber: s.optional(s.string()),
    carrierName: s.optionalNullable(s.string()),
    location: s.optional(s.lazy(() => locationSchema)),
    riskScore: s.optionalNullable(s.float64()),
    riskLevel: s.optional(s.string()),
    summary: s.optionalNullable(s.string()),
    generatedAt: s.optionalNullable(s.dateTime()),
    cached: s.optionalNullable(s.boolean()),
    summaryAvailable: s.optional(s.boolean()),
    signals: s.optional(s.lazy(() => signalsSchema)),
    _keysMap: {
      dotNumber: "dot_number",
      carrierName: "carrier_name",
      riskScore: "risk_score",
      riskLevel: "risk_level",
      generatedAt: "generated_at",
      summaryAvailable: "summary_available",
    },
  },
  { additionalProperties: s.json() },
);

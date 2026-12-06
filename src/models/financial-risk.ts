import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { riskSignalLevelSchema, type RiskSignalLevel } from "./risk-signal-level.js";

export type FinancialRisk = {
  /** Derived severity for a single signal category. */
  level?: RiskSignalLevel;
  subtitle?: string;
  confidence?: string | null;
  issues?: string[];
  details?: string | null;
  source?: string | null;
  sourceDomains?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const financialRiskSchema: Schema<FinancialRisk> = s.object<FinancialRisk>(
  {
    level: s.optional(s.lazy(() => riskSignalLevelSchema)),
    subtitle: s.optional(s.string()),
    confidence: s.optionalNullable(s.string()),
    issues: s.optional(s.array(s.string())),
    details: s.optionalNullable(s.string()),
    source: s.optionalNullable(s.string()),
    sourceDomains: s.optional(s.array(s.string())),
    _keysMap: {
      sourceDomains: "source_domains",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { riskSignalLevelSchema, type RiskSignalLevel } from "./risk-signal-level.js";

export type FraudSignals = {
  /** Derived severity for a single signal category. */
  level?: RiskSignalLevel;
  subtitle?: string;
  isChameleon?: boolean;
  confidence?: string | null;
  indicators?: string[];
  details?: string | null;
  relationshipRiskSummary?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fraudSignalsSchema: Schema<FraudSignals> = s.object<FraudSignals>(
  {
    level: s.optional(s.lazy(() => riskSignalLevelSchema)),
    subtitle: s.optional(s.string()),
    isChameleon: s.optional(s.boolean()),
    confidence: s.optionalNullable(s.string()),
    indicators: s.optional(s.array(s.string())),
    details: s.optionalNullable(s.string()),
    relationshipRiskSummary: s.optionalNullable(s.string()),
    _keysMap: {
      isChameleon: "is_chameleon",
      relationshipRiskSummary: "relationship_risk_summary",
    },
  },
  { additionalProperties: s.json() },
);

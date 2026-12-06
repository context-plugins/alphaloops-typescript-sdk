import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Risk = {
  overallLevel?: string | null;
  summary?: string | null;
  fraudConfidence?: string | null;
  fraudIndicators?: string[] | null;
  financialConfidence?: string | null;
  financialIssues?: string[] | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const riskSchema: Schema<Risk> = s.object<Risk>(
  {
    overallLevel: s.optionalNullable(s.string()),
    summary: s.optionalNullable(s.string()),
    fraudConfidence: s.optionalNullable(s.string()),
    fraudIndicators: s.optionalNullable(s.array(s.string())),
    financialConfidence: s.optionalNullable(s.string()),
    financialIssues: s.optionalNullable(s.array(s.string())),
    _keysMap: {
      overallLevel: "overall_level",
      fraudConfidence: "fraud_confidence",
      fraudIndicators: "fraud_indicators",
      financialConfidence: "financial_confidence",
      financialIssues: "financial_issues",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { riskSignalLevelSchema, type RiskSignalLevel } from "./risk-signal-level.js";
import { riskTriggeredComboSchema, type RiskTriggeredCombo } from "./risk-triggered-combo.js";

export type HistoricalPatterns = {
  /** Derived severity for a single signal category. */
  level?: RiskSignalLevel;
  subtitle?: string;
  triggeredCombos?: RiskTriggeredCombo[];
  insurance?: Record<string, unknown> | null;
  authority?: Record<string, unknown> | null;
  changeEvents?: Record<string, unknown> | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const historicalPatternsSchema: Schema<HistoricalPatterns> = s.object<HistoricalPatterns>(
  {
    level: s.optional(s.lazy(() => riskSignalLevelSchema)),
    subtitle: s.optional(s.string()),
    triggeredCombos: s.optional(s.array(s.lazy(() => riskTriggeredComboSchema))),
    insurance: s.optionalNullable(s.record(s.string(), s.unknown())),
    authority: s.optionalNullable(s.record(s.string(), s.unknown())),
    changeEvents: s.optionalNullable(s.record(s.string(), s.unknown())),
    _keysMap: {
      triggeredCombos: "triggered_combos",
      changeEvents: "change_events",
    },
  },
  { additionalProperties: s.json() },
);

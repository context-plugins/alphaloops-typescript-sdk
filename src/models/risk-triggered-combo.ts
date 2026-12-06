import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { severitySchema, type Severity } from "./severity.js";

export type RiskTriggeredCombo = {
  /** Stable combo identifier (e.g. sold_mc_signature_30d) */
  key?: string;
  /** Human-readable description */
  label?: string;
  severity?: Severity;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const riskTriggeredComboSchema: Schema<RiskTriggeredCombo> = s.object<RiskTriggeredCombo>(
  {
    key: s.optional(s.string()),
    label: s.optional(s.string()),
    severity: s.optional(s.lazy(() => severitySchema)),
  },
  { additionalProperties: s.json() },
);

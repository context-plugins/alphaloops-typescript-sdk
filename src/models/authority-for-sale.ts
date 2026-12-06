import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { riskSignalLevelSchema, type RiskSignalLevel } from "./risk-signal-level.js";

export type AuthorityForSale = {
  /** Derived severity for a single signal category. */
  level?: RiskSignalLevel;
  subtitle?: string;
  evidenceSummary?: string | null;
  mcSale?: Record<string, unknown> | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authorityForSaleSchema: Schema<AuthorityForSale> = s.object<AuthorityForSale>(
  {
    level: s.optional(s.lazy(() => riskSignalLevelSchema)),
    subtitle: s.optional(s.string()),
    evidenceSummary: s.optionalNullable(s.string()),
    mcSale: s.optionalNullable(s.record(s.string(), s.unknown())),
    _keysMap: {
      evidenceSummary: "evidence_summary",
      mcSale: "mc_sale",
    },
  },
  { additionalProperties: s.json() },
);

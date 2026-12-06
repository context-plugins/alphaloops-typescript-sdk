import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { riskSignalLevelSchema, type RiskSignalLevel } from "./risk-signal-level.js";

export type EquipmentForSale = {
  /** Derived severity for a single signal category. */
  level?: RiskSignalLevel;
  subtitle?: string;
  matchCount?: number;
  matches?: Record<string, unknown>[] | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const equipmentForSaleSchema: Schema<EquipmentForSale> = s.object<EquipmentForSale>(
  {
    level: s.optional(s.lazy(() => riskSignalLevelSchema)),
    subtitle: s.optional(s.string()),
    matchCount: s.optional(s.int()),
    matches: s.optionalNullable(s.array(s.record(s.string(), s.unknown()))),
    _keysMap: {
      matchCount: "match_count",
    },
  },
  { additionalProperties: s.json() },
);

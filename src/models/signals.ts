import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authorityForSaleSchema, type AuthorityForSale } from "./authority-for-sale.js";
import { equipmentForSaleSchema, type EquipmentForSale } from "./equipment-for-sale.js";
import { financialRiskSchema, type FinancialRisk } from "./financial-risk.js";
import { fraudSignalsSchema, type FraudSignals } from "./fraud-signals.js";
import { historicalPatternsSchema, type HistoricalPatterns } from "./historical-patterns.js";
import { recentActivitySchema, type RecentActivity } from "./recent-activity.js";

export type Signals = {
  authorityForSale?: AuthorityForSale;
  equipmentForSale?: EquipmentForSale;
  financialRisk?: FinancialRisk;
  fraudSignals?: FraudSignals;
  historicalPatterns?: HistoricalPatterns;
  recentActivity?: RecentActivity;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const signalsSchema: Schema<Signals> = s.object<Signals>(
  {
    authorityForSale: s.optional(s.lazy(() => authorityForSaleSchema)),
    equipmentForSale: s.optional(s.lazy(() => equipmentForSaleSchema)),
    financialRisk: s.optional(s.lazy(() => financialRiskSchema)),
    fraudSignals: s.optional(s.lazy(() => fraudSignalsSchema)),
    historicalPatterns: s.optional(s.lazy(() => historicalPatternsSchema)),
    recentActivity: s.optional(s.lazy(() => recentActivitySchema)),
    _keysMap: {
      authorityForSale: "authority_for_sale",
      equipmentForSale: "equipment_for_sale",
      financialRisk: "financial_risk",
      fraudSignals: "fraud_signals",
      historicalPatterns: "historical_patterns",
      recentActivity: "recent_activity",
    },
  },
  { additionalProperties: s.json() },
);

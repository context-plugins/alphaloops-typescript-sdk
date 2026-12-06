import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CarrierSafetyBenchmarkViolation = {
  timesCited?: number | null;
  lastCitedDate?: string | null;
  daysSince?: number | null;
  trendDirection?: string | null;
  trendSlopePerYr?: number | null;
  /** The rate the carrier is judged on, per the eligible_denominator rule */
  ratePer1K?: number | null;
  totalInspections?: number | null;
  /** Trailing quarters, oldest first */
  qCitations?: number[] | null;
  qInspections?: number[] | null;
  qInspectionsEligible?: number[] | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const carrierSafetyBenchmarkViolationSchema: Schema<CarrierSafetyBenchmarkViolation> =
  s.object<CarrierSafetyBenchmarkViolation>(
    {
      timesCited: s.optionalNullable(s.int()),
      lastCitedDate: s.optionalNullable(s.dateOnly()),
      daysSince: s.optionalNullable(s.int()),
      trendDirection: s.optionalNullable(s.string()),
      trendSlopePerYr: s.optionalNullable(s.float64()),
      ratePer1K: s.optionalNullable(s.float64()),
      totalInspections: s.optionalNullable(s.int()),
      qCitations: s.optionalNullable(s.array(s.float64())),
      qInspections: s.optionalNullable(s.array(s.float64())),
      qInspectionsEligible: s.optionalNullable(s.array(s.float64())),
      _keysMap: {
        timesCited: "times_cited",
        lastCitedDate: "last_cited_date",
        daysSince: "days_since",
        trendDirection: "trend_direction",
        trendSlopePerYr: "trend_slope_per_yr",
        ratePer1K: "rate_per_1k",
        totalInspections: "total_inspections",
        qCitations: "q_citations",
        qInspections: "q_inspections",
        qInspectionsEligible: "q_inspections_eligible",
      },
    },
    { additionalProperties: s.json() },
  );

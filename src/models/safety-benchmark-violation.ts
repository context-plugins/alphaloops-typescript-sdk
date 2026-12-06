import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  carrierSafetyBenchmarkViolationSchema,
  type CarrierSafetyBenchmarkViolation,
} from "./carrier-safety-benchmark-violation.js";
import { peerSchema, type Peer } from "./peer.js";

/** One violation family, carrier side vs peer side. Sorted worst over_index first. */
export type SafetyBenchmarkViolation = {
  unit?: string | null;
  unitId?: string;
  family?: string | null;
  /** FMCSA BASIC category */
  basic?: string | null;
  severity?: number | null;
  /**
   * true when both sides used the eligible-inspection denominator (vehicle-condition families are
   * only citable at CVSA levels 1/2/5)
   */
  eligibleDenominator?: boolean;
  carrier?: CarrierSafetyBenchmarkViolation;
  /** null when the lens resolves no bucket for this family */
  peer?: Peer | null;
  /**
   * carrier rate ÷ peer rate: 1.0 = at peer, 2.0 = double. Always computed from matched
   * denominators; null when the peer side is missing.
   */
  overIndex?: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const safetyBenchmarkViolationSchema: Schema<SafetyBenchmarkViolation> =
  s.object<SafetyBenchmarkViolation>(
    {
      unit: s.optionalNullable(s.string()),
      unitId: s.optional(s.string()),
      family: s.optionalNullable(s.string()),
      basic: s.optionalNullable(s.string()),
      severity: s.optionalNullable(s.float64()),
      eligibleDenominator: s.optional(s.boolean()),
      carrier: s.optional(s.lazy(() => carrierSafetyBenchmarkViolationSchema)),
      peer: s.optionalNullable(s.lazy(() => peerSchema)),
      overIndex: s.optionalNullable(s.float64()),
      _keysMap: {
        unitId: "unit_id",
        eligibleDenominator: "eligible_denominator",
        overIndex: "over_index",
      },
    },
    { additionalProperties: s.json() },
  );

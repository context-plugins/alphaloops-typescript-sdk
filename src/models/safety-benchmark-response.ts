import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  carrierSafetyBenchmarkResponseSchema,
  type CarrierSafetyBenchmarkResponse,
} from "./carrier-safety-benchmark-response.js";
import { categoriesSchema, type Categories } from "./categories.js";
import { flagsSchema, type Flags } from "./flags.js";
import { overallSchema, type Overall } from "./overall.js";
import { resolvedPeerGroupSchema, type ResolvedPeerGroup } from "./resolved-peer-group.js";
import { safetyBenchmarkMetricSchema, type SafetyBenchmarkMetric } from "./safety-benchmark-metric.js";
import {
  safetyBenchmarkViolationSchema,
  type SafetyBenchmarkViolation,
} from "./safety-benchmark-violation.js";

export type SafetyBenchmarkResponse = {
  dotNumber?: number;
  /** Weekly data vintage */
  asOf?: string | null;
  carrier?: CarrierSafetyBenchmarkResponse;
  /** The peer frame the comparison was placed in. */
  peerGroup?: ResolvedPeerGroup;
  /** FIXED — computed against the canonical peer model; never moves with peer_group */
  overall?: Overall;
  /** Key set is whatever the pipeline emitted — do not hardcode it */
  categories?: Record<string, Categories>;
  metrics?: SafetyBenchmarkMetric[];
  violations?: SafetyBenchmarkViolation[];
  violationsTruncated?: boolean;
  flags?: Flags;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const safetyBenchmarkResponseSchema: Schema<SafetyBenchmarkResponse> =
  s.object<SafetyBenchmarkResponse>(
    {
      dotNumber: s.optional(s.int()),
      asOf: s.optionalNullable(s.dateOnly()),
      carrier: s.optional(s.lazy(() => carrierSafetyBenchmarkResponseSchema)),
      peerGroup: s.optional(s.lazy(() => resolvedPeerGroupSchema)),
      overall: s.optional(s.lazy(() => overallSchema)),
      categories: s.optional(
        s.record(
          s.string(),
          s.lazy(() => categoriesSchema),
        ),
      ),
      metrics: s.optional(s.array(s.lazy(() => safetyBenchmarkMetricSchema))),
      violations: s.optional(s.array(s.lazy(() => safetyBenchmarkViolationSchema))),
      violationsTruncated: s.optional(s.boolean()),
      flags: s.optional(s.lazy(() => flagsSchema)),
      _keysMap: {
        dotNumber: "dot_number",
        asOf: "as_of",
        peerGroup: "peer_group",
        violationsTruncated: "violations_truncated",
      },
    },
    { additionalProperties: s.json() },
  );

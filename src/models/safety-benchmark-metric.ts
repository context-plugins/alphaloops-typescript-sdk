import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { directionSchema, type Direction } from "./direction.js";
import {
  peerSafetyBenchmarkMetricSchema,
  type PeerSafetyBenchmarkMetric,
} from "./peer-safety-benchmark-metric.js";
import { percentileSourceSchema, type PercentileSource } from "./percentile-source.js";

export type SafetyBenchmarkMetric = {
  metric?: string;
  label?: string | null;
  units?: string | null;
  carrierValue?: number | null;
  /** Oriented so 100 is always best */
  percentile?: number | null;
  /** Orientation of the RAW value */
  direction?: Direction;
  /** Whether this metric feeds the overall peer percentile */
  scored?: boolean;
  /**
   * precomputed = the pipeline’s own number (canonical lenses, matches the grade); interpolated =
   * placed inside the lens’s quantile distribution
   */
  percentileSource?: PercentileSource | null;
  peer?: PeerSafetyBenchmarkMetric | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const safetyBenchmarkMetricSchema: Schema<SafetyBenchmarkMetric> = s.object<SafetyBenchmarkMetric>(
  {
    metric: s.optional(s.string()),
    label: s.optionalNullable(s.string()),
    units: s.optionalNullable(s.string()),
    carrierValue: s.optionalNullable(s.float64()),
    percentile: s.optionalNullable(s.float64()),
    direction: s.optional(s.lazy(() => directionSchema)),
    scored: s.optional(s.boolean()),
    percentileSource: s.optionalNullable(s.lazy(() => percentileSourceSchema)),
    peer: s.optionalNullable(s.lazy(() => peerSafetyBenchmarkMetricSchema)),
    _keysMap: {
      carrierValue: "carrier_value",
      percentileSource: "percentile_source",
    },
  },
  { additionalProperties: s.json() },
);

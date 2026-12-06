import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { boxplotSchema, type Boxplot } from "./boxplot.js";

export type PeerSafetyBenchmarkMetric = {
  n?: number | null;
  median?: number | null;
  boxplot?: Boxplot | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const peerSafetyBenchmarkMetricSchema: Schema<PeerSafetyBenchmarkMetric> =
  s.object<PeerSafetyBenchmarkMetric>(
    {
      n: s.optionalNullable(s.int()),
      median: s.optionalNullable(s.float64()),
      boxplot: s.optionalNullable(s.lazy(() => boxplotSchema)),
    },
    { additionalProperties: s.json() },
  );

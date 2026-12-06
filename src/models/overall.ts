import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** FIXED — computed against the canonical peer model; never moves with peer_group */
export type Overall = {
  score?: number | null;
  grade?: string | null;
  /** Standing within the chosen lens (mean of scored metric percentiles) */
  peerPercentile?: number | null;
  industryPercentile?: number | null;
  dataConfidence?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const overallSchema: Schema<Overall> = s.object<Overall>(
  {
    score: s.optionalNullable(s.float64()),
    grade: s.optionalNullable(s.string()),
    peerPercentile: s.optionalNullable(s.float64()),
    industryPercentile: s.optionalNullable(s.float64()),
    dataConfidence: s.optionalNullable(s.string()),
    _keysMap: {
      peerPercentile: "peer_percentile",
      industryPercentile: "industry_percentile",
      dataConfidence: "data_confidence",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SummaryAlphaLoopsFmcsaCarrierDataMcSalesApi = {
  occurrenceCount?: number;
  /** 0-1; treat < 0.4 as weak */
  avgConfidence?: number | null;
  maxConfidence?: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const summaryAlphaLoopsFmcsaCarrierDataMcSalesApiSchema: Schema<SummaryAlphaLoopsFmcsaCarrierDataMcSalesApi> =
  s.object<SummaryAlphaLoopsFmcsaCarrierDataMcSalesApi>(
    {
      occurrenceCount: s.optional(s.int()),
      avgConfidence: s.optionalNullable(s.float64()),
      maxConfidence: s.optionalNullable(s.float64()),
      _keysMap: {
        occurrenceCount: "occurrence_count",
        avgConfidence: "avg_confidence",
        maxConfidence: "max_confidence",
      },
    },
    { additionalProperties: s.json() },
  );

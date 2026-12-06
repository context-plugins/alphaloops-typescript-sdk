import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** null when the lens resolves no bucket for this family */
export type Peer = {
  ratePer1K?: number | null;
  ratePer1KEligible?: number | null;
  oosPct?: number | null;
  groupCarriers?: number | null;
  groupInspections?: number | null;
  lowSample?: boolean;
  qRatePer1K?: number[] | null;
  qStarts?: string[] | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const peerSchema: Schema<Peer> = s.object<Peer>(
  {
    ratePer1K: s.optionalNullable(s.float64()),
    ratePer1KEligible: s.optionalNullable(s.float64()),
    oosPct: s.optionalNullable(s.float64()),
    groupCarriers: s.optionalNullable(s.int()),
    groupInspections: s.optionalNullable(s.int()),
    lowSample: s.optional(s.boolean()),
    qRatePer1K: s.optionalNullable(s.array(s.float64())),
    qStarts: s.optionalNullable(s.array(s.string())),
    _keysMap: {
      ratePer1K: "rate_per_1k",
      ratePer1KEligible: "rate_per_1k_eligible",
      oosPct: "oos_pct",
      groupCarriers: "group_carriers",
      groupInspections: "group_inspections",
      lowSample: "low_sample",
      qRatePer1K: "q_rate_per_1k",
      qStarts: "q_starts",
    },
  },
  { additionalProperties: s.json() },
);

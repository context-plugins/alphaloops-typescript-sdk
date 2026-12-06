import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Flags = {
  lowSample?: boolean;
  litigationNotes?: string[];
  dataLimitations?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flagsSchema: Schema<Flags> = s.object<Flags>(
  {
    lowSample: s.optional(s.boolean()),
    litigationNotes: s.optional(s.array(s.string())),
    dataLimitations: s.optional(s.array(s.string())),
    _keysMap: {
      lowSample: "low_sample",
      litigationNotes: "litigation_notes",
      dataLimitations: "data_limitations",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccidentsSummary = {
  total?: number | null;
  fatalities?: number | null;
  injuries?: number | null;
  towAway?: number | null;
  hazmat?: number | null;
  lastYear?: number | null;
  last180Days?: number | null;
  last90Days?: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accidentsSummarySchema: Schema<AccidentsSummary> = s.object<AccidentsSummary>(
  {
    total: s.optionalNullable(s.int()),
    fatalities: s.optionalNullable(s.int()),
    injuries: s.optionalNullable(s.int()),
    towAway: s.optionalNullable(s.int()),
    hazmat: s.optionalNullable(s.int()),
    lastYear: s.optionalNullable(s.int()),
    last180Days: s.optionalNullable(s.int()),
    last90Days: s.optionalNullable(s.int()),
    _keysMap: {
      towAway: "tow_away",
      lastYear: "last_year",
      last180Days: "last_180_days",
      last90Days: "last_90_days",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MostRecent = {
  date?: string;
  time?: string;
  location?: string;
  state?: string;
  dotNumber?: string;
  inspectionId?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mostRecentSchema: Schema<MostRecent> = s.object<MostRecent>(
  {
    date: s.optional(s.dateOnly()),
    time: s.optional(s.string()),
    location: s.optional(s.string()),
    state: s.optional(s.string()),
    dotNumber: s.optional(s.string()),
    inspectionId: s.optional(s.int()),
    _keysMap: {
      dotNumber: "dot_number",
      inspectionId: "inspection_id",
    },
  },
  { additionalProperties: s.json() },
);

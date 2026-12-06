import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Education = {
  school?: string;
  startDate?: string;
  endDate?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const educationSchema: Schema<Education> = s.object<Education>(
  {
    school: s.optional(s.string()),
    startDate: s.optional(s.string()),
    endDate: s.optionalNullable(s.string()),
    _keysMap: {
      startDate: "start_date",
      endDate: "end_date",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkExperience = {
  title?: string;
  company?: string;
  startDate?: string;
  endDate?: string | null;
  isPrimary?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workExperienceSchema: Schema<WorkExperience> = s.object<WorkExperience>(
  {
    title: s.optional(s.string()),
    company: s.optional(s.string()),
    startDate: s.optional(s.string()),
    endDate: s.optionalNullable(s.string()),
    isPrimary: s.optional(s.boolean()),
    _keysMap: {
      startDate: "start_date",
      endDate: "end_date",
      isPrimary: "is_primary",
    },
  },
  { additionalProperties: s.json() },
);

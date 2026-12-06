import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { categorySchema, type Category } from "./category.js";
import { idSchema, type Id } from "./unions/id.js";

export type TimelineEvent = {
  id?: Id;
  dotNumber?: string;
  detectedAt?: string;
  category?: Category;
  eventType?: string;
  headline?: string;
  fieldName?: string | null;
  oldValue?: string | null;
  newValue?: string | null;
  metadata?: Record<string, unknown> | null;
  source?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timelineEventSchema: Schema<TimelineEvent> = s.object<TimelineEvent>(
  {
    id: s.optional(s.lazy(() => idSchema)),
    dotNumber: s.optional(s.string()),
    detectedAt: s.optional(s.dateOnly()),
    category: s.optional(s.lazy(() => categorySchema)),
    eventType: s.optional(s.string()),
    headline: s.optional(s.string()),
    fieldName: s.optionalNullable(s.string()),
    oldValue: s.optionalNullable(s.string()),
    newValue: s.optionalNullable(s.string()),
    metadata: s.optionalNullable(s.record(s.string(), s.unknown())),
    source: s.optional(s.string()),
    _keysMap: {
      dotNumber: "dot_number",
      detectedAt: "detected_at",
      eventType: "event_type",
      fieldName: "field_name",
      oldValue: "old_value",
      newValue: "new_value",
    },
  },
  { additionalProperties: s.json() },
);

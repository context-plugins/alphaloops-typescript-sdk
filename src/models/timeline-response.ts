import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { timelineEventSchema, type TimelineEvent } from "./timeline-event.js";

export type TimelineResponse = {
  dotNumber?: string;
  total?: number;
  categoryCounts?: Record<string, number>;
  limit?: number;
  offset?: number;
  events?: TimelineEvent[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timelineResponseSchema: Schema<TimelineResponse> = s.object<TimelineResponse>(
  {
    dotNumber: s.optional(s.string()),
    total: s.optional(s.int()),
    categoryCounts: s.optional(s.record(s.string(), s.int())),
    limit: s.optional(s.int()),
    offset: s.optional(s.int()),
    events: s.optional(s.array(s.lazy(() => timelineEventSchema))),
    _keysMap: {
      dotNumber: "dot_number",
      categoryCounts: "category_counts",
    },
  },
  { additionalProperties: s.json() },
);

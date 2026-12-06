import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inspectionSchema, type Inspection } from "./inspection.js";

export type InspectionsResponse = {
  dotNumber?: string;
  totalInspections?: number;
  inspections?: Inspection[];
  limit?: number;
  offset?: number;
  totalResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inspectionsResponseSchema: Schema<InspectionsResponse> = s.object<InspectionsResponse>(
  {
    dotNumber: s.optional(s.string()),
    totalInspections: s.optional(s.int()),
    inspections: s.optional(s.array(s.lazy(() => inspectionSchema))),
    limit: s.optional(s.int()),
    offset: s.optional(s.int()),
    totalResults: s.optional(s.int()),
    _keysMap: {
      dotNumber: "dot_number",
      totalInspections: "total_inspections",
      totalResults: "total_results",
    },
  },
  { additionalProperties: s.json() },
);

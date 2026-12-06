import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vinDotAssociationSchema, type VinDotAssociation } from "./vin-dot-association.js";
import { vinLocationSchema, type VinLocation } from "./vin-location.js";

export type VinInspectionResponse = {
  vin?: string;
  inspectionCount?: number;
  sampleSize?: number;
  /** True when capped at 5,000 inspections; aggregations are over the returned sample. */
  truncated?: boolean;
  dotNumbers?: VinDotAssociation[];
  locations?: VinLocation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vinInspectionResponseSchema: Schema<VinInspectionResponse> = s.object<VinInspectionResponse>(
  {
    vin: s.optional(s.string()),
    inspectionCount: s.optional(s.int()),
    sampleSize: s.optional(s.int()),
    truncated: s.optional(s.boolean()),
    dotNumbers: s.optional(s.array(s.lazy(() => vinDotAssociationSchema))),
    locations: s.optional(s.array(s.lazy(() => vinLocationSchema))),
    _keysMap: {
      inspectionCount: "inspection_count",
      sampleSize: "sample_size",
      dotNumbers: "dot_numbers",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Trailer = {
  vin?: string;
  dotNumber?: string;
  manufacturer?: string;
  modelYear?: number;
  trailerType?: string;
  reefer?: boolean;
  licensePlate?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trailerSchema: Schema<Trailer> = s.object<Trailer>(
  {
    vin: s.optional(s.string()),
    dotNumber: s.optional(s.string()),
    manufacturer: s.optional(s.string()),
    modelYear: s.optional(s.int()),
    trailerType: s.optional(s.string()),
    reefer: s.optional(s.boolean()),
    licensePlate: s.optional(s.string()),
    _keysMap: {
      dotNumber: "dot_number",
      modelYear: "model_year",
      trailerType: "trailer_type",
      licensePlate: "license_plate",
    },
  },
  { additionalProperties: s.json() },
);

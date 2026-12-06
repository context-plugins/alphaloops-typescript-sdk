import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Technology = {
  telematics?: string[] | null;
  tms?: string[] | null;
  fuelCard?: string[] | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const technologySchema: Schema<Technology> = s.object<Technology>(
  {
    telematics: s.optionalNullable(s.array(s.string())),
    tms: s.optionalNullable(s.array(s.string())),
    fuelCard: s.optionalNullable(s.array(s.string())),
    _keysMap: {
      fuelCard: "fuel_card",
    },
  },
  { additionalProperties: s.json() },
);

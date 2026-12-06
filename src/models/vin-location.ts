import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VinLocation = {
  fips?: string;
  stateFips?: string;
  countyFips?: string;
  countyName?: string;
  stateAbbrev?: string;
  latitude?: number;
  longitude?: number;
  lastSeen?: string;
  inspectionCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vinLocationSchema: Schema<VinLocation> = s.object<VinLocation>(
  {
    fips: s.optional(s.string()),
    stateFips: s.optional(s.string()),
    countyFips: s.optional(s.string()),
    countyName: s.optional(s.string()),
    stateAbbrev: s.optional(s.string()),
    latitude: s.optional(s.float64()),
    longitude: s.optional(s.float64()),
    lastSeen: s.optional(s.dateOnly()),
    inspectionCount: s.optional(s.int()),
    _keysMap: {
      stateFips: "state_fips",
      countyFips: "county_fips",
      countyName: "county_name",
      stateAbbrev: "state_abbrev",
      lastSeen: "last_seen",
      inspectionCount: "inspection_count",
    },
  },
  { additionalProperties: s.json() },
);

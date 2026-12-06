import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { severityFatalSchema, type SeverityFatal } from "./severity-fatal.js";

export type Crash = {
  crashId?: string;
  reportNumber?: string;
  date?: string;
  state?: string;
  city?: string;
  location?: string;
  fatalities?: number;
  injuries?: number;
  towAway?: boolean;
  hazmatReleased?: boolean;
  severity?: SeverityFatal;
  vehicleConfiguration?: string;
  cargoBodyType?: string;
  roadSurfaceCondition?: string;
  trafficway?: string;
  weatherCondition?: string;
  lightCondition?: string;
  vehiclesInAccident?: number;
  truckOrBus?: string;
  gvwRating?: string;
  federalRecordable?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const crashSchema: Schema<Crash> = s.object<Crash>(
  {
    crashId: s.optional(s.string()),
    reportNumber: s.optional(s.string()),
    date: s.optional(s.dateOnly()),
    state: s.optional(s.string()),
    city: s.optional(s.string()),
    location: s.optional(s.string()),
    fatalities: s.optional(s.int()),
    injuries: s.optional(s.int()),
    towAway: s.optional(s.boolean()),
    hazmatReleased: s.optional(s.boolean()),
    severity: s.optional(s.lazy(() => severityFatalSchema)),
    vehicleConfiguration: s.optional(s.string()),
    cargoBodyType: s.optional(s.string()),
    roadSurfaceCondition: s.optional(s.string()),
    trafficway: s.optional(s.string()),
    weatherCondition: s.optional(s.string()),
    lightCondition: s.optional(s.string()),
    vehiclesInAccident: s.optional(s.int()),
    truckOrBus: s.optional(s.string()),
    gvwRating: s.optional(s.string()),
    federalRecordable: s.optional(s.boolean()),
    _keysMap: {
      crashId: "crash_id",
      reportNumber: "report_number",
      towAway: "tow_away",
      hazmatReleased: "hazmat_released",
      vehicleConfiguration: "vehicle_configuration",
      cargoBodyType: "cargo_body_type",
      roadSurfaceCondition: "road_surface_condition",
      weatherCondition: "weather_condition",
      lightCondition: "light_condition",
      vehiclesInAccident: "vehicles_in_accident",
      truckOrBus: "truck_or_bus",
      gvwRating: "gvw_rating",
      federalRecordable: "federal_recordable",
    },
  },
  { additionalProperties: s.json() },
);

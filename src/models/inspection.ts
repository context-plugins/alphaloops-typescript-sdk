import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Inspection = {
  inspectionId?: string;
  reportNumber?: string;
  date?: string;
  state?: string;
  level?: number;
  startTime?: string;
  endTime?: string;
  location?: string;
  facility?: string;
  carrierName?: string;
  shipperName?: string;
  grossVehicleWeight?: number;
  violationsTotal?: number;
  driverViolations?: number;
  vehicleViolations?: number;
  hazmatViolations?: number;
  oosTotal?: number;
  oosDriver?: boolean;
  oosVehicle?: boolean;
  oosHazmat?: boolean;
  trafficEnforcement?: boolean;
  sizeWeightEnforcement?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inspectionSchema: Schema<Inspection> = s.object<Inspection>(
  {
    inspectionId: s.optional(s.string()),
    reportNumber: s.optional(s.string()),
    date: s.optional(s.dateOnly()),
    state: s.optional(s.string()),
    level: s.optional(s.int()),
    startTime: s.optional(s.string()),
    endTime: s.optional(s.string()),
    location: s.optional(s.string()),
    facility: s.optional(s.string()),
    carrierName: s.optional(s.string()),
    shipperName: s.optional(s.string()),
    grossVehicleWeight: s.optional(s.int()),
    violationsTotal: s.optional(s.int()),
    driverViolations: s.optional(s.int()),
    vehicleViolations: s.optional(s.int()),
    hazmatViolations: s.optional(s.int()),
    oosTotal: s.optional(s.int()),
    oosDriver: s.optional(s.boolean()),
    oosVehicle: s.optional(s.boolean()),
    oosHazmat: s.optional(s.boolean()),
    trafficEnforcement: s.optional(s.boolean()),
    sizeWeightEnforcement: s.optional(s.boolean()),
    _keysMap: {
      inspectionId: "inspection_id",
      reportNumber: "report_number",
      startTime: "start_time",
      endTime: "end_time",
      carrierName: "carrier_name",
      shipperName: "shipper_name",
      grossVehicleWeight: "gross_vehicle_weight",
      violationsTotal: "violations_total",
      driverViolations: "driver_violations",
      vehicleViolations: "vehicle_violations",
      hazmatViolations: "hazmat_violations",
      oosTotal: "oos_total",
      oosDriver: "oos_driver",
      oosVehicle: "oos_vehicle",
      oosHazmat: "oos_hazmat",
      trafficEnforcement: "traffic_enforcement",
      sizeWeightEnforcement: "size_weight_enforcement",
    },
  },
  { additionalProperties: s.json() },
);

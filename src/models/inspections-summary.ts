import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Out-of-service and violation counts live here (nested), not at the top level. */
export type InspectionsSummary = {
  total?: number | null;
  driverOosTotal?: number | null;
  vehicleOosTotal?: number | null;
  driverViolationsTotal?: number | null;
  vehicleViolationsTotal?: number | null;
  hazmatViolationsTotal?: number | null;
  lastYear?: number | null;
  last90Days?: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inspectionsSummarySchema: Schema<InspectionsSummary> = s.object<InspectionsSummary>(
  {
    total: s.optionalNullable(s.int()),
    driverOosTotal: s.optionalNullable(s.int()),
    vehicleOosTotal: s.optionalNullable(s.int()),
    driverViolationsTotal: s.optionalNullable(s.int()),
    vehicleViolationsTotal: s.optionalNullable(s.int()),
    hazmatViolationsTotal: s.optionalNullable(s.int()),
    lastYear: s.optionalNullable(s.int()),
    last90Days: s.optionalNullable(s.int()),
    _keysMap: {
      driverOosTotal: "driver_oos_total",
      vehicleOosTotal: "vehicle_oos_total",
      driverViolationsTotal: "driver_violations_total",
      vehicleViolationsTotal: "vehicle_violations_total",
      hazmatViolationsTotal: "hazmat_violations_total",
      lastYear: "last_year",
      last90Days: "last_90_days",
    },
  },
  { additionalProperties: s.json() },
);

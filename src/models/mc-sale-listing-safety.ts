import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Safety stats as claimed in the post text, not FMCSA records. */
export type McSaleListingSafety = {
  totalInspections?: number | null;
  totalViolations?: number | null;
  totalCrashes?: number | null;
  vehicleOosPct?: number | null;
  driverOosPct?: number | null;
  vehicleOosCount?: number | null;
  driverOosCount?: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mcSaleListingSafetySchema: Schema<McSaleListingSafety> = s.object<McSaleListingSafety>(
  {
    totalInspections: s.optionalNullable(s.int()),
    totalViolations: s.optionalNullable(s.int()),
    totalCrashes: s.optionalNullable(s.int()),
    vehicleOosPct: s.optionalNullable(s.float64()),
    driverOosPct: s.optionalNullable(s.float64()),
    vehicleOosCount: s.optionalNullable(s.int()),
    driverOosCount: s.optionalNullable(s.int()),
    _keysMap: {
      totalInspections: "total_inspections",
      totalViolations: "total_violations",
      totalCrashes: "total_crashes",
      vehicleOosPct: "vehicle_oos_pct",
      driverOosPct: "driver_oos_pct",
      vehicleOosCount: "vehicle_oos_count",
      driverOosCount: "driver_oos_count",
    },
  },
  { additionalProperties: s.json() },
);

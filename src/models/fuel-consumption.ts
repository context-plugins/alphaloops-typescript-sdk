import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FuelConsumption = {
  estimatedAnnualGallons?: number | null;
  estimatedMonthlyGallons?: number | null;
  confidence?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fuelConsumptionSchema: Schema<FuelConsumption> = s.object<FuelConsumption>(
  {
    estimatedAnnualGallons: s.optionalNullable(s.float64()),
    estimatedMonthlyGallons: s.optionalNullable(s.float64()),
    confidence: s.optionalNullable(s.string()),
    _keysMap: {
      estimatedAnnualGallons: "estimated_annual_gallons",
      estimatedMonthlyGallons: "estimated_monthly_gallons",
    },
  },
  { additionalProperties: s.json() },
);

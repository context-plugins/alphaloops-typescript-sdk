import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Insurance = {
  hasBipdCoverage?: boolean | null;
  hasCargoCoverage?: boolean | null;
  hasBondCoverage?: boolean | null;
  bipdTotalCoverage?: number | null;
  bipdRequiredAmount?: number | null;
  bipdPrimaryInsurer?: string | null;
  bipdPrimaryEffectiveDate?: string | null;
  cargoInsurer?: string | null;
  cargoRequired?: boolean | null;
  bondRequired?: boolean | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const insuranceSchema: Schema<Insurance> = s.object<Insurance>(
  {
    hasBipdCoverage: s.optionalNullable(s.boolean()),
    hasCargoCoverage: s.optionalNullable(s.boolean()),
    hasBondCoverage: s.optionalNullable(s.boolean()),
    bipdTotalCoverage: s.optionalNullable(s.float64()),
    bipdRequiredAmount: s.optionalNullable(s.float64()),
    bipdPrimaryInsurer: s.optionalNullable(s.string()),
    bipdPrimaryEffectiveDate: s.optionalNullable(s.string()),
    cargoInsurer: s.optionalNullable(s.string()),
    cargoRequired: s.optionalNullable(s.boolean()),
    bondRequired: s.optionalNullable(s.boolean()),
    _keysMap: {
      hasBipdCoverage: "has_bipd_coverage",
      hasCargoCoverage: "has_cargo_coverage",
      hasBondCoverage: "has_bond_coverage",
      bipdTotalCoverage: "bipd_total_coverage",
      bipdRequiredAmount: "bipd_required_amount",
      bipdPrimaryInsurer: "bipd_primary_insurer",
      bipdPrimaryEffectiveDate: "bipd_primary_effective_date",
      cargoInsurer: "cargo_insurer",
      cargoRequired: "cargo_required",
      bondRequired: "bond_required",
    },
  },
  { additionalProperties: s.json() },
);

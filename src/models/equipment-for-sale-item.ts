import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { equipmentTypeSchema, type EquipmentType } from "./equipment-type.js";

/**
 * A fleet VIN matched to a marketplace listing. equipment_type determines which extra fields are
 * populated.
 */
export type EquipmentForSaleItem = {
  equipmentType?: EquipmentType;
  vin?: string;
  lastSeenInInspection?: string | null;
  inspectionCount?: number;
  listingTitle?: string | null;
  manufacturer?: string | null;
  model?: string | null;
  modelYear?: number | null;
  price?: number | null;
  category?: string | null;
  description?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const equipmentForSaleItemSchema: Schema<EquipmentForSaleItem> = s.object<EquipmentForSaleItem>(
  {
    equipmentType: s.optional(s.lazy(() => equipmentTypeSchema)),
    vin: s.optional(s.string()),
    lastSeenInInspection: s.optionalNullable(s.dateOnly()),
    inspectionCount: s.optional(s.int()),
    listingTitle: s.optionalNullable(s.string()),
    manufacturer: s.optionalNullable(s.string()),
    model: s.optionalNullable(s.string()),
    modelYear: s.optionalNullable(s.int()),
    price: s.optionalNullable(s.float64()),
    category: s.optionalNullable(s.string()),
    description: s.optionalNullable(s.string()),
    _keysMap: {
      equipmentType: "equipment_type",
      lastSeenInInspection: "last_seen_in_inspection",
      inspectionCount: "inspection_count",
      listingTitle: "listing_title",
      modelYear: "model_year",
    },
  },
  { additionalProperties: s.json() },
);

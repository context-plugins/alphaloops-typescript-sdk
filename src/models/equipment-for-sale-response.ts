import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { equipmentForSaleItemSchema, type EquipmentForSaleItem } from "./equipment-for-sale-item.js";
import { paginationSchema, type Pagination } from "./pagination.js";

export type EquipmentForSaleResponse = {
  dotNumber?: string;
  totalListings?: number;
  equipment?: EquipmentForSaleItem[];
  pagination?: Pagination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const equipmentForSaleResponseSchema: Schema<EquipmentForSaleResponse> =
  s.object<EquipmentForSaleResponse>(
    {
      dotNumber: s.optional(s.string()),
      totalListings: s.optional(s.int()),
      equipment: s.optional(s.array(s.lazy(() => equipmentForSaleItemSchema))),
      pagination: s.optional(s.lazy(() => paginationSchema)),
      _keysMap: {
        dotNumber: "dot_number",
        totalListings: "total_listings",
      },
    },
    { additionalProperties: s.json() },
  );

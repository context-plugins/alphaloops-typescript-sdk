import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { SortOrder, sortOrderSchema } from "./sort-order.js";

/** Filter body for POST /v1/carriers/query. All fields optional. */
export type CarrierQueryRequest = {
  /**
   * Filter conditions to include. Supports scalar equality, arrays, range objects ({ min, max }),
   * and a location object ({ latitude, longitude, radius_miles }).
   */
  include?: Record<string, unknown>;
  /** Filter conditions to exclude (same shape as include). */
  exclude?: Record<string, unknown>;
  /** Fields to return on each result (e.g. ["dot_number", "legal_name", "power_units"]). */
  fields?: string[];
  /** Sort field: power_units, drivers, date_added, safety_rating, annual_revenue, distance, etc. */
  sortBy?: string;
  /** @default SortOrder.Desc */
  sortOrder?: SortOrder;
  /** @default 25 */
  limit?: number;
  /** @default 1 */
  page?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const carrierQueryRequestSchema: Schema<CarrierQueryRequest> = s.object<CarrierQueryRequest>(
  {
    include: s.optional(s.record(s.string(), s.unknown())),
    exclude: s.optional(s.record(s.string(), s.unknown())),
    fields: s.optional(s.array(s.string())),
    sortBy: s.optional(s.string()),
    sortOrder: s.defaulted(sortOrderSchema, SortOrder.Desc),
    limit: s.defaulted(s.int(), 25),
    page: s.defaulted(s.int(), 1),
    _keysMap: {
      sortBy: "sort_by",
      sortOrder: "sort_order",
    },
  },
  { additionalProperties: s.json() },
);

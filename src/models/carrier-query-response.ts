import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { paginationSchema, type Pagination } from "./pagination.js";

export type CarrierQueryResponse = {
  totalResults?: number;
  /**
   * Carrier objects projected to the requested fields (or default fields when fields is omitted).
   * When a geo-radius filter is used, each result includes distance_miles.
   */
  results?: Record<string, unknown>[];
  pagination?: Pagination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const carrierQueryResponseSchema: Schema<CarrierQueryResponse> = s.object<CarrierQueryResponse>(
  {
    totalResults: s.optional(s.int()),
    results: s.optional(s.array(s.record(s.string(), s.unknown()))),
    pagination: s.optional(s.lazy(() => paginationSchema)),
    _keysMap: {
      totalResults: "total_results",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { carrierSearchResultSchema, type CarrierSearchResult } from "./carrier-search-result.js";
import { paginationSchema, type Pagination } from "./pagination.js";

export type CarrierSearchResponse = {
  totalResults?: number;
  results?: CarrierSearchResult[];
  pagination?: Pagination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const carrierSearchResponseSchema: Schema<CarrierSearchResponse> = s.object<CarrierSearchResponse>(
  {
    totalResults: s.optional(s.int()),
    results: s.optional(s.array(s.lazy(() => carrierSearchResultSchema))),
    pagination: s.optional(s.lazy(() => paginationSchema)),
    _keysMap: {
      totalResults: "total_results",
    },
  },
  { additionalProperties: s.json() },
);

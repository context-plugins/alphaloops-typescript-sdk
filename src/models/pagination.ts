import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Pagination = {
  page?: number;
  limit?: number;
  totalResults?: number;
  totalPages?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paginationSchema: Schema<Pagination> = s.object<Pagination>(
  {
    page: s.optional(s.int()),
    limit: s.optional(s.int()),
    totalResults: s.optional(s.int()),
    totalPages: s.optional(s.int()),
    _keysMap: {
      totalResults: "total_results",
      totalPages: "total_pages",
    },
  },
  { additionalProperties: s.json() },
);

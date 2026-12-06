import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  paginationCustomDataCollectionResponseSchema,
  type PaginationCustomDataCollectionResponse,
} from "../pagination-custom-data-collection-response.js";
import { paginationSchema, type Pagination } from "../pagination.js";

/**
 * Page mode: page/limit/total_results/total_pages. Cursor mode: limit/next_cursor/has_more
 * (next_cursor null when done), no totals.
 */
export type PaginationCustomDataCollectionResponseOneOf = Pagination | PaginationCustomDataCollectionResponse;

export const paginationCustomDataCollectionResponseOneOfSchema: Schema<PaginationCustomDataCollectionResponseOneOf> =
  s.of<PaginationCustomDataCollectionResponseOneOf>(
    s.union([s.lazy(() => paginationSchema), s.lazy(() => paginationCustomDataCollectionResponseSchema)]),
  );

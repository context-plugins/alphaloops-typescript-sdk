import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customDataFieldSchema, type CustomDataField } from "./custom-data-field.js";
import { customDataRecordSchema, type CustomDataRecord } from "./custom-data-record.js";
import {
  paginationCustomDataCollectionResponseOneOfSchema,
  type PaginationCustomDataCollectionResponseOneOf,
} from "./unions/pagination-custom-data-collection-response-one-of.js";

export type CustomDataCollectionResponse = {
  /** Page mode only. May be approximate when no filters are applied; exact when filtered. */
  totalResults?: number;
  fields?: CustomDataField[];
  records?: CustomDataRecord[];
  /**
   * Page mode: page/limit/total_results/total_pages. Cursor mode: limit/next_cursor/has_more
   * (next_cursor null when done), no totals.
   */
  pagination?: PaginationCustomDataCollectionResponseOneOf;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customDataCollectionResponseSchema: Schema<CustomDataCollectionResponse> =
  s.object<CustomDataCollectionResponse>(
    {
      totalResults: s.optional(s.int()),
      fields: s.optional(s.array(s.lazy(() => customDataFieldSchema))),
      records: s.optional(s.array(s.lazy(() => customDataRecordSchema))),
      pagination: s.optional(s.lazy(() => paginationCustomDataCollectionResponseOneOfSchema)),
      _keysMap: {
        totalResults: "total_results",
      },
    },
    { additionalProperties: s.json() },
  );

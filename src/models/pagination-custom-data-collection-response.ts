import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PaginationCustomDataCollectionResponse = {
  limit?: number;
  /** Pass as ?cursor= for the next page; null when the export is complete */
  nextCursor?: string | null;
  hasMore?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paginationCustomDataCollectionResponseSchema: Schema<PaginationCustomDataCollectionResponse> =
  s.object<PaginationCustomDataCollectionResponse>(
    {
      limit: s.optional(s.int()),
      nextCursor: s.optionalNullable(s.string()),
      hasMore: s.optional(s.boolean()),
      _keysMap: {
        nextCursor: "next_cursor",
        hasMore: "has_more",
      },
    },
    { additionalProperties: s.json() },
  );

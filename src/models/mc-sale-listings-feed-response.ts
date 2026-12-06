import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mcSaleFeedItemSchema, type McSaleFeedItem } from "./mc-sale-feed-item.js";

export type McSaleListingsFeedResponse = {
  listings?: McSaleFeedItem[];
  limit?: number;
  hasMore?: boolean;
  /** Opaque keyset cursor — pass back verbatim; page/offset params return 400 */
  nextCursor?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mcSaleListingsFeedResponseSchema: Schema<McSaleListingsFeedResponse> =
  s.object<McSaleListingsFeedResponse>(
    {
      listings: s.optional(s.array(s.lazy(() => mcSaleFeedItemSchema))),
      limit: s.optional(s.int()),
      hasMore: s.optional(s.boolean()),
      nextCursor: s.optionalNullable(s.string()),
      _keysMap: {
        hasMore: "has_more",
        nextCursor: "next_cursor",
      },
    },
    { additionalProperties: s.json() },
  );

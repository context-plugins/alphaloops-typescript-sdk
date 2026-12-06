import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { engagementSchema, type Engagement } from "./engagement.js";
import { sourceSchema, type Source } from "./source.js";

/** Source-post metadata. The whole group is null when the source post is no longer available. */
export type McSaleListingPost = {
  source?: Source;
  sourceUrl?: string | null;
  sourceName?: string | null;
  postedAt?: string | null;
  engagement?: Engagement | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mcSaleListingPostSchema: Schema<McSaleListingPost> = s.object<McSaleListingPost>(
  {
    source: s.optional(s.lazy(() => sourceSchema)),
    sourceUrl: s.optionalNullable(s.string()),
    sourceName: s.optionalNullable(s.string()),
    postedAt: s.optionalNullable(s.string()),
    engagement: s.optionalNullable(s.lazy(() => engagementSchema)),
    _keysMap: {
      sourceUrl: "source_url",
      sourceName: "source_name",
      postedAt: "posted_at",
    },
  },
  { additionalProperties: s.json() },
);

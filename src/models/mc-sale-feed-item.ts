import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mcSaleListingAssetsSchema, type McSaleListingAssets } from "./mc-sale-listing-assets.js";
import { mcSaleListingAuthoritySchema, type McSaleListingAuthority } from "./mc-sale-listing-authority.js";
import { mcSaleListingPostSchema, type McSaleListingPost } from "./mc-sale-listing-post.js";
import { mcSaleListingSafetySchema, type McSaleListingSafety } from "./mc-sale-listing-safety.js";

/** One raw listing from the cross-source feed, independent of carrier resolution. */
export type McSaleFeedItem = {
  /** source-prefixed stable id, e.g. "facebook_group:<uuid>" */
  id?: string;
  postUrl?: string | null;
  postText?: string | null;
  sellerName?: string | null;
  phone?: string | null;
  email?: string | null;
  /** DOTs this listing has been resolved to (empty when unresolved) */
  linkedDotNumbers?: number[];
  /** Source-post metadata. The whole group is null when the source post is no longer available. */
  post?: McSaleListingPost | null;
  /**
   * Authority details extracted from the post text — the SELLER’S CLAIMS, not FMCSA records;
   * cross-check against /authority.
   */
  authority?: McSaleListingAuthority | null;
  /** Safety stats as claimed in the post text, not FMCSA records. */
  safety?: McSaleListingSafety | null;
  /**
   * What the seller says is included. Booleans are tri-state: null means the post didn’t mention
   * it.
   */
  includedAssets?: McSaleListingAssets | null;
  /** Parsed numeric price; null when unparsed or outside $1-$1M sanity bounds */
  askingPriceUsd?: number | null;
  /** true once a sold marker is detected; expect lag */
  sold?: boolean | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mcSaleFeedItemSchema: Schema<McSaleFeedItem> = s.object<McSaleFeedItem>(
  {
    id: s.optional(s.string()),
    postUrl: s.optionalNullable(s.string()),
    postText: s.optionalNullable(s.string()),
    sellerName: s.optionalNullable(s.string()),
    phone: s.optionalNullable(s.string()),
    email: s.optionalNullable(s.string()),
    linkedDotNumbers: s.optional(s.array(s.int())),
    post: s.optionalNullable(s.lazy(() => mcSaleListingPostSchema)),
    authority: s.optionalNullable(s.lazy(() => mcSaleListingAuthoritySchema)),
    safety: s.optionalNullable(s.lazy(() => mcSaleListingSafetySchema)),
    includedAssets: s.optionalNullable(s.lazy(() => mcSaleListingAssetsSchema)),
    askingPriceUsd: s.optionalNullable(s.float64()),
    sold: s.optionalNullable(s.boolean()),
    _keysMap: {
      postUrl: "post_url",
      postText: "post_text",
      sellerName: "seller_name",
      linkedDotNumbers: "linked_dot_numbers",
      includedAssets: "included_assets",
      askingPriceUsd: "asking_price_usd",
    },
  },
  { additionalProperties: s.json() },
);

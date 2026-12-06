import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mcSaleListingAssetsSchema, type McSaleListingAssets } from "./mc-sale-listing-assets.js";
import { mcSaleListingAuthoritySchema, type McSaleListingAuthority } from "./mc-sale-listing-authority.js";
import { mcSaleListingPostSchema, type McSaleListingPost } from "./mc-sale-listing-post.js";
import { mcSaleListingSafetySchema, type McSaleListingSafety } from "./mc-sale-listing-safety.js";

export type McSaleListing = {
  sellerName?: string | null;
  phone?: string | null;
  email?: string | null;
  askingPrice?: string | null;
  authorityAge?: string | null;
  postUrl?: string | null;
  sourceFile?: string | null;
  /** 0–1 match confidence for this observation */
  confidence?: number | null;
  reasoning?: string | null;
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
  /**
   * Parsed numeric price; the legacy asking_price string is retained for backwards compatibility
   */
  askingPriceUsd?: number | null;
  /** true once a sold marker is detected on the post; expect lag */
  sold?: boolean | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mcSaleListingSchema: Schema<McSaleListing> = s.object<McSaleListing>(
  {
    sellerName: s.optionalNullable(s.string()),
    phone: s.optionalNullable(s.string()),
    email: s.optionalNullable(s.string()),
    askingPrice: s.optionalNullable(s.string()),
    authorityAge: s.optionalNullable(s.string()),
    postUrl: s.optionalNullable(s.string()),
    sourceFile: s.optionalNullable(s.string()),
    confidence: s.optionalNullable(s.float64()),
    reasoning: s.optionalNullable(s.string()),
    post: s.optionalNullable(s.lazy(() => mcSaleListingPostSchema)),
    authority: s.optionalNullable(s.lazy(() => mcSaleListingAuthoritySchema)),
    safety: s.optionalNullable(s.lazy(() => mcSaleListingSafetySchema)),
    includedAssets: s.optionalNullable(s.lazy(() => mcSaleListingAssetsSchema)),
    askingPriceUsd: s.optionalNullable(s.float64()),
    sold: s.optionalNullable(s.boolean()),
    _keysMap: {
      sellerName: "seller_name",
      askingPrice: "asking_price",
      authorityAge: "authority_age",
      postUrl: "post_url",
      sourceFile: "source_file",
      includedAssets: "included_assets",
      askingPriceUsd: "asking_price_usd",
    },
  },
  { additionalProperties: s.json() },
);

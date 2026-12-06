import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { errorSchema, type Error } from "../models/error.js";
import {
  mcSaleListingsFeedResponseSchema,
  type McSaleListingsFeedResponse,
} from "../models/mc-sale-listings-feed-response.js";
import type { Servers } from "../servers.js";

export class McSaleListings {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Raw authority-for-sale listings feed
   *
   * @remarks
   * Cursor-paginated feed of raw listings across all monitored sale channels and marketplaces,
   * independent of carrier resolution. Ordered posted-at descending; follow next_cursor until
   * has_more is false. Offset/page params return 400.
   *
   * @returns One page of the raw listings feed
   *
   * @throws {@link McSaleListings.ListMcSaleListingsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AlphaloopsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listMcSaleListings(
    request: McSaleListings.ListMcSaleListingsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<McSaleListingsFeedResponse, McSaleListings.ListMcSaleListingsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/mc-sale-listings"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 25) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "source", value: request.source, schema: s.optional(s.string()) },
          { name: "posted_after", value: request.postedAfter, schema: s.optional(s.dateTime()) },
          { name: "posted_before", value: request.postedBefore, schema: s.optional(s.dateTime()) },
          { name: "state", value: request.state, schema: s.optional(s.string()) },
          { name: "min_price", value: request.minPrice, schema: s.optional(s.float64()) },
          { name: "max_price", value: request.maxPrice, schema: s.optional(s.float64()) },
          { name: "amazon_status", value: request.amazonStatus, schema: s.optional(s.string()) },
          { name: "highway_setup", value: request.highwaySetup, schema: s.optional(s.boolean()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: mcSaleListingsFeedResponseSchema },
        errorFactory: McSaleListings.ListMcSaleListingsError,
      },
      options,
    );
  }
}

export namespace McSaleListings {
  export type ListMcSaleListingsRequest = {
    /** @default 25 */
    limit?: number;
    /** Opaque next_cursor from a previous response */
    cursor?: string;
    /** Comma-separated subset of: facebook_group, facebook_page, telegram, mcxchange, bizbuysell */
    source?: string;
    postedAfter?: Date;
    postedBefore?: Date;
    /** 2-letter authority state extracted from the post */
    state?: string;
    /** Only listings with a parsed price >= this (parsed prices are bounded $1-$1M) */
    minPrice?: number;
    maxPrice?: number;
    /** Live | Suspended | Not Applicable — sources without Amazon metadata are excluded when set */
    amazonStatus?: string;
    highwaySetup?: boolean;
  };

  export const listMcSaleListingsRequestSchema: Schema<ListMcSaleListingsRequest> = s.lazySchema(() =>
    s.object<ListMcSaleListingsRequest>({
      limit: s.defaulted(s.int().check(s.lte(100)), 25),
      cursor: s.optional(s.string()),
      source: s.optional(s.string()),
      postedAfter: s.optional(s.dateTime()),
      postedBefore: s.optional(s.dateTime()),
      state: s.optional(s.string()),
      minPrice: s.optional(s.float64()),
      maxPrice: s.optional(s.float64()),
      amazonStatus: s.optional(s.string()),
      highwaySetup: s.optional(s.boolean()),
    }),
  );

  export class ListMcSaleListingsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListMcSaleListingsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}

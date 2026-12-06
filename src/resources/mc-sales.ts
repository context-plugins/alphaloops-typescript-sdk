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
  mcSalesCollectionResponseSchema,
  type McSalesCollectionResponse,
} from "../models/mc-sales-collection-response.js";
import {
  SortByAlphaLoopsFmcsaCarrierDataMcSalesApi,
  sortByAlphaLoopsFmcsaCarrierDataMcSalesApiSchema,
} from "../models/sort-by-alpha-loops-fmcsa-carrier-data-mc-sales-api.js";
import { SortOrder, sortOrderSchema } from "../models/sort-order.js";
import type { Servers } from "../servers.js";

export class McSales {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List carrier-resolved authority-for-sale records
   *
   * @remarks
   * Paginated collection of every carrier-resolved authority-for-sale record (one row per DOT),
   * same row shape as /v1/carriers/{dot_number}/mc-sales. Built for bulk export and incremental
   * sync: pass updated_after with sort_by=updated_at&sort_order=asc to sync changes since your last
   * pull.
   *
   * @returns One page of resolved records
   *
   * @throws {@link McSales.ListMcSalesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AlphaloopsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listMcSales(
    request: McSales.ListMcSalesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<McSalesCollectionResponse, McSales.ListMcSalesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/mc-sales"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 25) },
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 1) },
          {
            name: "sort_by",
            value: request.sortBy,
            schema: s.defaulted(
              sortByAlphaLoopsFmcsaCarrierDataMcSalesApiSchema,
              SortByAlphaLoopsFmcsaCarrierDataMcSalesApi.UpdatedAt,
            ),
          },
          {
            name: "sort_order",
            value: request.sortOrder,
            schema: s.defaulted(sortOrderSchema, SortOrder.Desc),
          },
          { name: "created_after", value: request.createdAfter, schema: s.optional(s.dateTime()) },
          { name: "created_before", value: request.createdBefore, schema: s.optional(s.dateTime()) },
          { name: "updated_after", value: request.updatedAfter, schema: s.optional(s.dateTime()) },
          { name: "updated_before", value: request.updatedBefore, schema: s.optional(s.dateTime()) },
          { name: "state", value: request.state, schema: s.optional(s.string()) },
          { name: "min_confidence", value: request.minConfidence, schema: s.optional(s.float64()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: mcSalesCollectionResponseSchema },
        errorFactory: McSales.ListMcSalesError,
      },
      options,
    );
  }
}

export namespace McSales {
  export type ListMcSalesRequest = {
    /** @default 25 */
    limit?: number;
    /** @default 1 */
    page?: number;
    /** @default SortByAlphaLoopsFmcsaCarrierDataMcSalesApi.UpdatedAt */
    sortBy?: SortByAlphaLoopsFmcsaCarrierDataMcSalesApi;
    /** @default SortOrder.Desc */
    sortOrder?: SortOrder;
    createdAfter?: Date;
    createdBefore?: Date;
    updatedAfter?: Date;
    updatedBefore?: Date;
    /** 2-letter carrier state */
    state?: string;
    minConfidence?: number;
  };

  export const listMcSalesRequestSchema: Schema<ListMcSalesRequest> = s.lazySchema(() =>
    s.object<ListMcSalesRequest>({
      limit: s.defaulted(s.int().check(s.lte(100)), 25),
      page: s.defaulted(s.int(), 1),
      sortBy: s.defaulted(
        sortByAlphaLoopsFmcsaCarrierDataMcSalesApiSchema,
        SortByAlphaLoopsFmcsaCarrierDataMcSalesApi.UpdatedAt,
      ),
      sortOrder: s.defaulted(sortOrderSchema, SortOrder.Desc),
      createdAfter: s.optional(s.dateTime()),
      createdBefore: s.optional(s.dateTime()),
      updatedAfter: s.optional(s.dateTime()),
      updatedBefore: s.optional(s.dateTime()),
      state: s.optional(s.string()),
      minConfidence: s.optional(s.float64().check(s.gte(0), s.lte(1))),
    }),
  );

  export class ListMcSalesError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListMcSalesError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}

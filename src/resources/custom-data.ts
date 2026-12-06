import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  customDataCollectionResponseSchema,
  type CustomDataCollectionResponse,
} from "../models/custom-data-collection-response.js";
import {
  customDataFieldsResponseSchema,
  type CustomDataFieldsResponse,
} from "../models/custom-data-fields-response.js";
import {
  customDataLookupRequestInternalSchema,
  type CustomDataLookupRequest,
} from "../models/custom-data-lookup-request.js";
import {
  customDataLookupResponseSchema,
  type CustomDataLookupResponse,
} from "../models/custom-data-lookup-response.js";
import { errorSchema, type Error } from "../models/error.js";
import {
  SortByAlphaLoopsFmcsaCarrierDataCustomDataApi,
  sortByAlphaLoopsFmcsaCarrierDataCustomDataApiSchema,
} from "../models/sort-by-alpha-loops-fmcsa-carrier-data-custom-data-api.js";
import { SortOrder, sortOrderSchema } from "../models/sort-order.js";
import type { Servers } from "../servers.js";

export class CustomData {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Discover custom data availability and schema
   *
   * @remarks
   * Whether custom data is enabled for the calling account, and the schema of the exposed fields.
   * Safe capability probe: a key without custom data receives 200 with custom_data_enabled: false,
   * never 403. Call this before using the custom-data endpoints.
   *
   * @returns Capability flag and field schema
   *
   * @throws {@link CustomData.GetCustomDataFieldsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AlphaloopsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCustomDataFields(
    options?: RequestOptions,
  ): ApiPromise<CustomDataFieldsResponse, CustomData.GetCustomDataFieldsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/custom-data/fields"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: customDataFieldsResponseSchema },
        errorFactory: CustomData.GetCustomDataFieldsError,
      },
      options,
    );
  }

  /**
   * List custom-data records
   *
   * @remarks
   * Paginated collection of the account’s custom-data records. Page mode for browsing; cursor
   * (keyset) mode — required for full exports — forces dot_number ascending order (lexicographic;
   * dot_number is a string). Use updated_after for incremental sync after an initial export. Full
   * exports typically exceed the default daily quota; contact support to arrange a limit increase
   * first.
   *
   * @returns Records with page- or cursor-mode pagination
   *
   * @throws {@link CustomData.ListCustomDataError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AlphaloopsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCustomData(
    request: CustomData.ListCustomDataRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CustomDataCollectionResponse, CustomData.ListCustomDataError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/custom-data"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 1) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "dot_number", value: request.dotNumber, schema: s.optional(s.string()) },
          { name: "updated_after", value: request.updatedAfter, schema: s.optional(s.dateTime()) },
          { name: "updated_before", value: request.updatedBefore, schema: s.optional(s.dateTime()) },
          {
            name: "sort_by",
            value: request.sortBy,
            schema: s.defaulted(
              sortByAlphaLoopsFmcsaCarrierDataCustomDataApiSchema,
              SortByAlphaLoopsFmcsaCarrierDataCustomDataApi.UpdatedAt,
            ),
          },
          {
            name: "sort_order",
            value: request.sortOrder,
            schema: s.defaulted(sortOrderSchema, SortOrder.Desc),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: customDataCollectionResponseSchema },
        errorFactory: CustomData.ListCustomDataError,
      },
      options,
    );
  }

  /**
   * Batch custom-data lookup
   *
   * @remarks
   * Custom-data records for up to 500 DOT numbers in one call. Records come back under the
   * requested DOT number; misses are listed in missing_dot_numbers. Optional fields projection
   * narrows the returned custom_data keys.
   *
   * @returns Batch results with found/missing partition
   *
   * @throws {@link CustomData.LookupCustomDataError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AlphaloopsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  lookupCustomData(
    request: CustomData.LookupCustomDataRequest,
    options?: RequestOptions,
  ): ApiPromise<CustomDataLookupResponse, CustomData.LookupCustomDataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/custom-data/lookup"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: customDataLookupRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: customDataLookupResponseSchema },
        errorFactory: CustomData.LookupCustomDataError,
      },
      options,
    );
  }
}

export namespace CustomData {
  export class GetCustomDataFieldsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCustomDataFieldsError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 503, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type ListCustomDataRequest = {
    /** @default 100 */
    limit?: number;
    /** 1-based. Mutually exclusive with cursor (400 if both are sent). @default 1 */
    page?: number;
    /** Opaque next_cursor from a previous response. Follow until has_more is false. */
    cursor?: string;
    /**
     * Comma-separated list of up to 50 DOT numbers (each 1-8 digits); use POST
     * /v1/custom-data/lookup for larger batches
     */
    dotNumber?: string;
    /** ISO-8601; records loaded on/after */
    updatedAfter?: Date;
    /** ISO-8601; date-only values include the whole day */
    updatedBefore?: Date;
    /**
     * Ignored in cursor mode; other values return 400
     *
     * @default SortByAlphaLoopsFmcsaCarrierDataCustomDataApi.UpdatedAt
     */
    sortBy?: SortByAlphaLoopsFmcsaCarrierDataCustomDataApi;
    /** @default SortOrder.Desc */
    sortOrder?: SortOrder;
  };

  export const listCustomDataRequestSchema: Schema<ListCustomDataRequest> = s.lazySchema(() =>
    s.object<ListCustomDataRequest>({
      limit: s.defaulted(s.int().check(s.lte(1000)), 100),
      page: s.defaulted(s.int(), 1),
      cursor: s.optional(s.string()),
      dotNumber: s.optional(s.string()),
      updatedAfter: s.optional(s.dateTime()),
      updatedBefore: s.optional(s.dateTime()),
      sortBy: s.defaulted(
        sortByAlphaLoopsFmcsaCarrierDataCustomDataApiSchema,
        SortByAlphaLoopsFmcsaCarrierDataCustomDataApi.UpdatedAt,
      ),
      sortOrder: s.defaulted(sortOrderSchema, SortOrder.Desc),
    }),
  );

  export class ListCustomDataError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCustomDataError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 503, kind: "error5", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type LookupCustomDataRequest = {
    body: CustomDataLookupRequest;
  };

  export class LookupCustomDataError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<LookupCustomDataError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 503, kind: "error5", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}

import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { errorSchema, type Error } from "../models/error.js";
import { v1VinsRequestSchema, type V1VinsRequest } from "../models/v1-vins-request.js";
import { vinsResponseSchema, type VinsResponse } from "../models/vins-response.js";
import type { Servers } from "../servers.js";

export class Vins {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Look up one or more VINs
   *
   * @remarks
   * For each VIN, returns its FMCSA inspection-unit history, most recent sighting, every DOT it has
   * been associated with, and whether it has ever been listed for sale. Accepts a single VIN or a
   * comma-separated list via query params. Max 100 VINs per request; results preserve input order
   * and include misses (found: false).
   *
   * @returns Per-VIN lookup results in input order
   *
   * @throws {@link Vins.LookupVinsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AlphaloopsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  lookupVins(
    request: Vins.LookupVinsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<VinsResponse, Vins.LookupVinsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/vins"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "vin", value: request.vin, schema: s.optional(s.string()) },
          { name: "vins", value: request.vins, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: vinsResponseSchema },
        errorFactory: Vins.LookupVinsError,
      },
      options,
    );
  }

  /**
   * Batch look up VINs
   *
   * @remarks
   * Batch form of the VIN lookup. Send a JSON array of VINs in the request body. Max 100 VINs per
   * request; results preserve input order and include misses (found: false).
   *
   * @returns Per-VIN lookup results in input order
   *
   * @throws {@link Vins.LookupVinsBatchError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AlphaloopsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  lookupVinsBatch(
    request: Vins.LookupVinsBatchRequest,
    options?: RequestOptions,
  ): ApiPromise<VinsResponse, Vins.LookupVinsBatchError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/vins"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: v1VinsRequestSchema },
      },
      {
        success: { kind: "json", schema: vinsResponseSchema },
        errorFactory: Vins.LookupVinsBatchError,
      },
      options,
    );
  }
}

export namespace Vins {
  export type LookupVinsRequest = {
    /** A single VIN to look up (e.g. ?vin=3AKJHHDR3RSUV5213). Case-insensitive. */
    vin?: string;
    /** Comma-separated list of VINs (e.g. ?vins=VIN1,VIN2,VIN3). Max 100. */
    vins?: string;
  };

  export class LookupVinsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<LookupVinsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type LookupVinsBatchRequest = {
    body: V1VinsRequest;
  };

  export class LookupVinsBatchError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<LookupVinsBatchError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}

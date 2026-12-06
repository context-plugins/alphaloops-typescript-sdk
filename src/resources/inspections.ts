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
  vinInspectionResponseSchema,
  type VinInspectionResponse,
} from "../models/vin-inspection-response.js";
import { violationsResponseSchema, type ViolationsResponse } from "../models/violations-response.js";
import type { Servers } from "../servers.js";

export class Inspections {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get violations for a specific inspection
   *
   * @remarks
   * Retrieve all violations from a specific roadside inspection. Use the inspection report number
   * returned from the Inspections endpoint.
   *
   * @returns Paginated violation records
   *
   * @throws {@link Inspections.GetInspectionViolationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AlphaloopsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getInspectionViolations(
    request: Inspections.GetInspectionViolationsRequest,
    options?: RequestOptions,
  ): ApiPromise<ViolationsResponse, Inspections.GetInspectionViolationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/inspections/{inspection_id}/violations"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "inspection_id", value: request.inspectionId, schema: s.string() }],
        query: [
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 1) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 25) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: violationsResponseSchema },
        errorFactory: Inspections.GetInspectionViolationsError,
      },
      options,
    );
  }

  /**
   * Get inspection history for a VIN
   *
   * @remarks
   * Look up the inspection history for a VIN. Returns the unique DOT numbers the VIN has been
   * associated with (with last date seen on each), plus the unique FIPS-coded county locations
   * where the VIN has been inspected. Capped at the 5,000 most-recent inspections; successful
   * responses are edge-cached for 24h.
   *
   * @returns VIN inspection history aggregated by DOT and location
   *
   * @throws {@link Inspections.GetVinInspectionHistoryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AlphaloopsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getVinInspectionHistory(
    request: Inspections.GetVinInspectionHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<VinInspectionResponse, Inspections.GetVinInspectionHistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/inspections/vin/{vin}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "vin", value: request.vin, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: vinInspectionResponseSchema },
        errorFactory: Inspections.GetVinInspectionHistoryError,
      },
      options,
    );
  }
}

export namespace Inspections {
  export type GetInspectionViolationsRequest = {
    /** The inspection report number */
    inspectionId: string;
    /** Page number (default: 1) @default 1 */
    page?: number;
    /** Results per page (default: 25, max: 100) @default 25 */
    limit?: number;
  };

  export const getInspectionViolationsRequestSchema: Schema<GetInspectionViolationsRequest> = s.lazySchema(
    () =>
      s.object<GetInspectionViolationsRequest>({
        inspectionId: s.string(),
        page: s.defaulted(s.int(), 1),
        limit: s.defaulted(s.int().check(s.lte(100)), 25),
      }),
  );

  export class GetInspectionViolationsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetInspectionViolationsError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetVinInspectionHistoryRequest = {
    /** Vehicle Identification Number (case-insensitive — normalized to uppercase server-side) */
    vin: string;
  };

  export class GetVinInspectionHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetVinInspectionHistoryError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}

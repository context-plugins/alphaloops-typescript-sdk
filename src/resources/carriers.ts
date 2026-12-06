import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { authorityResponseSchema, type AuthorityResponse } from "../models/authority-response.js";
import { carrierProfileSchema, type CarrierProfile } from "../models/carrier-profile.js";
import { carrierQueryRequestSchema, type CarrierQueryRequest } from "../models/carrier-query-request.js";
import { carrierQueryResponseSchema, type CarrierQueryResponse } from "../models/carrier-query-response.js";
import {
  carrierSearchResponseSchema,
  type CarrierSearchResponse,
} from "../models/carrier-search-response.js";
import { connectionsResponseSchema, type ConnectionsResponse } from "../models/connections-response.js";
import { crashesResponseSchema, type CrashesResponse } from "../models/crashes-response.js";
import {
  customDataCarrierResponseSchema,
  type CustomDataCarrierResponse,
} from "../models/custom-data-carrier-response.js";
import {
  equipmentForSaleResponseSchema,
  type EquipmentForSaleResponse,
} from "../models/equipment-for-sale-response.js";
import { errorSchema, type Error } from "../models/error.js";
import { inspectionsResponseSchema, type InspectionsResponse } from "../models/inspections-response.js";
import { insuranceResponseSchema, type InsuranceResponse } from "../models/insurance-response.js";
import { mcSalesResponseSchema, type McSalesResponse } from "../models/mc-sales-response.js";
import { newsResponseInternalSchema, type NewsResponse } from "../models/news-response.js";
import { overviewResponseSchema, type OverviewResponse } from "../models/overview-response.js";
import { riskSignalsResponseSchema, type RiskSignalsResponse } from "../models/risk-signals-response.js";
import {
  safetyBenchmarkResponseSchema,
  type SafetyBenchmarkResponse,
} from "../models/safety-benchmark-response.js";
import {
  safetyBenchmarkViolationsPageSchema,
  type SafetyBenchmarkViolationsPage,
} from "../models/safety-benchmark-violations-page.js";
import { severityFatalSchema, type SeverityFatal } from "../models/severity-fatal.js";
import { similarResponseSchema, type SimilarResponse } from "../models/similar-response.js";
import { SortBy, sortBySchema } from "../models/sort-by.js";
import { SortOrderVariantMzkjsf, sortOrderVariantMzkjsfSchema } from "../models/sort-order-variant-mzkjsf.js";
import { timelineResponseSchema, type TimelineResponse } from "../models/timeline-response.js";
import { trailersResponseSchema, type TrailersResponse } from "../models/trailers-response.js";
import { trucksResponseSchema, type TrucksResponse } from "../models/trucks-response.js";
import type { Servers } from "../servers.js";

export class Carriers {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get carrier operating authority history
   *
   * @remarks
   * Returns all authority actions including grants, revocations, and reinstatements.
   *
   * @returns Authority history records
   *
   * @throws {@link Carriers.GetCarrierAuthorityError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AlphaloopsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCarrierAuthority(
    request: Carriers.GetCarrierAuthorityRequest,
    options?: RequestOptions,
  ): ApiPromise<AuthorityResponse, Carriers.GetCarrierAuthorityError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/carriers/{dot_number}/authority"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "dot_number", value: request.dotNumber, schema: s.string() }],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 50) },
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: authorityResponseSchema },
        errorFactory: Carriers.GetCarrierAuthorityError,
      },
      options,
    );
  }

  /**
   * Look up a carrier by DOT number
   *
   * @remarks
   * Returns the full carrier profile with 200+ fields including identity, authority, safety, fleet,
   * technology stack, and contacts. Use the fields parameter to project only the fields you need.
   *
   * @returns Full carrier profile
   *
   * @throws {@link Carriers.GetCarrierByDotError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AlphaloopsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCarrierByDot(
    request: Carriers.GetCarrierByDotRequest,
    options?: RequestOptions,
  ): ApiPromise<CarrierProfile, Carriers.GetCarrierByDotError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/carriers/{dot_number}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "dot_number", value: request.dotNumber, schema: s.string() }],
        query: [{ name: "fields", value: request.fields, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: carrierProfileSchema },
        errorFactory: Carriers.GetCarrierByDotError,
      },
      options,
    );
  }

  /**
   * Look up a carrier by MC/MX docket number
   *
   * @remarks
   * Returns the full carrier profile (same fields as the DOT lookup). Supports the same ?fields=
   * projection parameter.
   *
   * @returns Full carrier profile
   *
   * @throws {@link Carriers.GetCarrierByMcError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AlphaloopsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCarrierByMc(
    request: Carriers.GetCarrierByMcRequest,
    options?: RequestOptions,
  ): ApiPromise<CarrierProfile, Carriers.GetCarrierByMcError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/carriers/mc/{mc_number}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "mc_number", value: request.mcNumber, schema: s.string() }],
        query: [{ name: "fields", value: request.fields, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: carrierProfileSchema },
        errorFactory: Carriers.GetCarrierByMcError,
      },
      options,
    );
  }

  /**
   * Get a carrier's relationship graph
   *
   * @remarks
   * Retrieve a carrier's corporate connections graph — shared officers, addresses, phones, emails,
   * and equipment linking it to other carriers.
   *
   * @returns Connection graph nodes and edges
   *
   * @throws {@link Carriers.GetCarrierConnectionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AlphaloopsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCarrierConnections(
    request: Carriers.GetCarrierConnectionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ConnectionsResponse, Carriers.GetCarrierConnectionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/carriers/{dot_number}/connections"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "dot_number", value: request.dotNumber, schema: s.string() }],
        query: [{ name: "limit", value: request.limit, schema: s.defaulted(s.int(), 50) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: connectionsResponseSchema },
        errorFactory: Carriers.GetCarrierConnectionsError,
      },
      options,
    );
  }

  /**
   * Get carrier crash history
   *
   * @remarks
   * Returns reported crash history with details, severity, and contributing factors.
   *
   * @returns Paginated crash records
   *
   * @throws {@link Carriers.GetCarrierCrashesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AlphaloopsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCarrierCrashes(
    request: Carriers.GetCarrierCrashesRequest,
    options?: RequestOptions,
  ): ApiPromise<CrashesResponse, Carriers.GetCarrierCrashesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/carriers/{dot_number}/crashes"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "dot_number", value: request.dotNumber, schema: s.string() }],
        query: [
          { name: "start_date", value: request.startDate, schema: s.optional(s.dateOnly()) },
          { name: "end_date", value: request.endDate, schema: s.optional(s.dateOnly()) },
          {
            name: "severity",
            value: request.severity,
            schema: s.optional(s.lazy(() => severityFatalSchema)),
          },
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 1) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 25) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: crashesResponseSchema },
        errorFactory: Carriers.GetCarrierCrashesError,
      },
      options,
    );
  }

  /**
   * Get custom data for a carrier
   *
   * @remarks
   * The account’s custom-data record for one carrier. A miss returns 200 with found: false, never
   * 404. Leading-zero requests are retried with zeros stripped (one direction only); the response
   * echoes the requested dot_number.
   *
   * @returns Record, or a found: false sentinel
   *
   * @throws {@link Carriers.GetCarrierCustomDataError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AlphaloopsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCarrierCustomData(
    request: Carriers.GetCarrierCustomDataRequest,
    options?: RequestOptions,
  ): ApiPromise<CustomDataCarrierResponse, Carriers.GetCarrierCustomDataError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/carriers/{dot_number}/custom-data"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "dot_number", value: request.dotNumber, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: customDataCarrierResponseSchema },
        errorFactory: Carriers.GetCarrierCustomDataError,
      },
      options,
    );
  }

  /**
   * Get carrier fleet VINs listed for sale
   *
   * @remarks
   * Cross-references the VINs this carrier has been inspected with against a marketplace dataset of
   * trucks and trailers currently (or recently) listed for sale. Returns one row per matching VIN,
   * sorted by most recent inspection date. Empty results are common.
   *
   * @returns Paginated equipment-marketplace matches
   *
   * @throws {@link Carriers.GetCarrierEquipmentForSaleError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AlphaloopsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCarrierEquipmentForSale(
    request: Carriers.GetCarrierEquipmentForSaleRequest,
    options?: RequestOptions,
  ): ApiPromise<EquipmentForSaleResponse, Carriers.GetCarrierEquipmentForSaleError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/carriers/{dot_number}/equipment-for-sale"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "dot_number", value: request.dotNumber, schema: s.string() }],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 25) },
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 1) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: equipmentForSaleResponseSchema },
        errorFactory: Carriers.GetCarrierEquipmentForSaleError,
      },
      options,
    );
  }

  /**
   * Get carrier inspection history
   *
   * @remarks
   * Returns roadside inspection history with metadata and out-of-service counts. Use
   * /v1/inspections/{inspection_id}/violations to get violation details for a specific inspection.
   *
   * @returns Paginated inspection records
   *
   * @throws {@link Carriers.GetCarrierInspectionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AlphaloopsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCarrierInspections(
    request: Carriers.GetCarrierInspectionsRequest,
    options?: RequestOptions,
  ): ApiPromise<InspectionsResponse, Carriers.GetCarrierInspectionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/carriers/{dot_number}/inspections"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "dot_number", value: request.dotNumber, schema: s.string() }],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 50) },
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: inspectionsResponseSchema },
        errorFactory: Carriers.GetCarrierInspectionsError,
      },
      options,
    );
  }

  /**
   * Get carrier insurance filings
   *
   * @remarks
   * Retrieve insurance filings (BIPD, cargo, bond) for a carrier from the FMCSA insurance table.
   * Includes policy numbers, coverage limits, and insurer details.
   *
   * @returns Paginated insurance filings
   *
   * @throws {@link Carriers.GetCarrierInsuranceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AlphaloopsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCarrierInsurance(
    request: Carriers.GetCarrierInsuranceRequest,
    options?: RequestOptions,
  ): ApiPromise<InsuranceResponse, Carriers.GetCarrierInsuranceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/carriers/{dot_number}/insurance"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "dot_number", value: request.dotNumber, schema: s.string() }],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 50) },
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 1) },
          { name: "sort_by", value: request.sortBy, schema: s.defaulted(sortBySchema, SortBy.EffectiveDate) },
          {
            name: "sort_order",
            value: request.sortOrder,
            schema: s.defaulted(sortOrderVariantMzkjsfSchema, SortOrderVariantMzkjsf.Desc),
          },
          { name: "insurance_type", value: request.insuranceType, schema: s.optional(s.string()) },
          { name: "insurer", value: request.insurer, schema: s.optional(s.string()) },
          { name: "min_coverage", value: request.minCoverage, schema: s.optional(s.int()) },
          { name: "date_from", value: request.dateFrom, schema: s.optional(s.dateOnly()) },
          { name: "date_to", value: request.dateTo, schema: s.optional(s.dateOnly()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: insuranceResponseSchema },
        errorFactory: Carriers.GetCarrierInsuranceError,
      },
      options,
    );
  }

  /**
   * Get carrier insurance filings by MC number
   *
   * @remarks
   * Retrieve insurance filings by MC docket number. Same response shape and filters as the
   * DOT-based insurance endpoint.
   *
   * @returns Paginated insurance filings
   *
   * @throws {@link Carriers.GetCarrierInsuranceByMcError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AlphaloopsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCarrierInsuranceByMc(
    request: Carriers.GetCarrierInsuranceByMcRequest,
    options?: RequestOptions,
  ): ApiPromise<InsuranceResponse, Carriers.GetCarrierInsuranceByMcError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/carriers/mc/{mc_number}/insurance"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "mc_number", value: request.mcNumber, schema: s.string() }],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 50) },
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 1) },
          { name: "sort_by", value: request.sortBy, schema: s.defaulted(sortBySchema, SortBy.EffectiveDate) },
          {
            name: "sort_order",
            value: request.sortOrder,
            schema: s.defaulted(sortOrderVariantMzkjsfSchema, SortOrderVariantMzkjsf.Desc),
          },
          { name: "insurance_type", value: request.insuranceType, schema: s.optional(s.string()) },
          { name: "insurer", value: request.insurer, schema: s.optional(s.string()) },
          { name: "min_coverage", value: request.minCoverage, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: insuranceResponseSchema },
        errorFactory: Carriers.GetCarrierInsuranceByMcError,
      },
      options,
    );
  }

  /**
   * Get authority-for-sale listings for a carrier
   *
   * @remarks
   * Returns any authority-for-sale listings (Facebook groups, Telegram channels, BizBuySell, etc.)
   * linked to this carrier's DOT number, with seller info, asking prices, post URLs, and matching
   * reasoning. Returns found: false with mc_sale: null when no listings are linked.
   *
   * @returns Authority-for-sale listings, or a found: false sentinel when none are linked
   *
   * @throws {@link Carriers.GetCarrierMcSalesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AlphaloopsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCarrierMcSales(
    request: Carriers.GetCarrierMcSalesRequest,
    options?: RequestOptions,
  ): ApiPromise<McSalesResponse, Carriers.GetCarrierMcSalesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/carriers/{dot_number}/mc-sales"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "dot_number", value: request.dotNumber, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: mcSalesResponseSchema },
        errorFactory: Carriers.GetCarrierMcSalesError,
      },
      options,
    );
  }

  /**
   * Get carrier news and press mentions
   *
   * @remarks
   * Returns recent news articles and press mentions related to the carrier.
   *
   * @returns Paginated news articles
   *
   * @throws {@link Carriers.GetCarrierNewsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AlphaloopsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCarrierNews(
    request: Carriers.GetCarrierNewsRequest,
    options?: RequestOptions,
  ): ApiPromise<NewsResponse, Carriers.GetCarrierNewsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/carriers/{dot_number}/news"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "dot_number", value: request.dotNumber, schema: s.string() }],
        query: [
          { name: "start_date", value: request.startDate, schema: s.optional(s.dateOnly()) },
          { name: "end_date", value: request.endDate, schema: s.optional(s.dateOnly()) },
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 1) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 25) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: newsResponseInternalSchema },
        errorFactory: Carriers.GetCarrierNewsError,
      },
      options,
    );
  }

  /**
   * Get an AI-generated carrier overview
   *
   * @remarks
   * Returns an AI-generated summary overview of a carrier including key highlights.
   *
   * @returns AI-generated overview and highlights
   *
   * @throws {@link Carriers.GetCarrierOverviewError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AlphaloopsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCarrierOverview(
    request: Carriers.GetCarrierOverviewRequest,
    options?: RequestOptions,
  ): ApiPromise<OverviewResponse, Carriers.GetCarrierOverviewError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/carriers/{dot_number}/overview"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "dot_number", value: request.dotNumber, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: overviewResponseSchema },
        errorFactory: Carriers.GetCarrierOverviewError,
      },
      options,
    );
  }

  /**
   * Get aggregated carrier risk signals
   *
   * @remarks
   * Aggregated carrier risk assessment in a single call. Returns an AI-generated risk score (0-10)
   * and level, plus six signal categories — authority-for-sale listings, equipment-for-sale
   * marketplace matches, financial-distress indicators, fraud/chameleon patterns, historical
   * authority/insurance/change-event patterns, and recent news sentiment. Each category carries a
   * derived level of "high", "medium", "clear", or "unknown". The risk summary is cached; pass
   * force_refresh=true to force regeneration.
   *
   * @returns Scored risk header plus six derived signal categories
   *
   * @throws {@link Carriers.GetCarrierRiskSignalsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AlphaloopsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCarrierRiskSignals(
    request: Carriers.GetCarrierRiskSignalsRequest,
    options?: RequestOptions,
  ): ApiPromise<RiskSignalsResponse, Carriers.GetCarrierRiskSignalsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/carriers/{dot_number}/risk-signals"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "dot_number", value: request.dotNumber, schema: s.string() }],
        query: [
          { name: "force_refresh", value: request.forceRefresh, schema: s.defaulted(s.boolean(), false) },
          {
            name: "include_equipment",
            value: request.includeEquipment,
            schema: s.defaulted(s.boolean(), true),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: riskSignalsResponseSchema },
        errorFactory: Carriers.GetCarrierRiskSignalsError,
      },
      options,
    );
  }

  /**
   * Get a carrier’s safety benchmark
   *
   * @remarks
   * A carrier’s safety standing: a FIXED overall score and letter grade (computed once against the
   * canonical peer model — it never changes with the lens) plus a peer comparison re-framed against
   * whichever peer_group you pick. Percentiles are always oriented so 100 is best. Check
   * peer_group.reliable before presenting comparisons; thin buckets (n < 384) are returned flagged,
   * never hidden. Data refreshes weekly (as_of). 404 no_benchmark means the carrier has no
   * inspection history, not an invalid DOT.
   *
   * @returns Fixed standing plus the requested sections framed by the chosen lens
   *
   * @throws {@link Carriers.GetCarrierSafetyBenchmarkError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AlphaloopsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCarrierSafetyBenchmark(
    request: Carriers.GetCarrierSafetyBenchmarkRequest,
    options?: RequestOptions,
  ): ApiPromise<SafetyBenchmarkResponse, Carriers.GetCarrierSafetyBenchmarkError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/carriers/{dot_number}/safety-benchmark"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "dot_number", value: request.dotNumber, schema: s.string() }],
        query: [
          { name: "peer_group", value: request.peerGroup, schema: s.defaulted(s.string(), "industry") },
          { name: "include", value: request.include, schema: s.optional(s.string()) },
          { name: "peer_key", value: request.peerKey, schema: s.optional(s.string()) },
          { name: "violations_limit", value: request.violationsLimit, schema: s.defaulted(s.int(), 25) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: safetyBenchmarkResponseSchema },
        errorFactory: Carriers.GetCarrierSafetyBenchmarkError,
      },
      options,
    );
  }

  /**
   * Page a carrier’s benchmark violations
   *
   * @remarks
   * The violations section of the safety benchmark on its own, paginated. Same peer framing and row
   * shape as the parent endpoint, sorted worst over-index first.
   *
   * @returns One page of violation standings
   *
   * @throws {@link Carriers.GetCarrierSafetyBenchmarkViolationsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlphaloopsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCarrierSafetyBenchmarkViolations(
    request: Carriers.GetCarrierSafetyBenchmarkViolationsRequest,
    options?: RequestOptions,
  ): ApiPromise<SafetyBenchmarkViolationsPage, Carriers.GetCarrierSafetyBenchmarkViolationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/carriers/{dot_number}/safety-benchmark/violations"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "dot_number", value: request.dotNumber, schema: s.string() }],
        query: [
          { name: "peer_group", value: request.peerGroup, schema: s.defaulted(s.string(), "industry") },
          { name: "peer_key", value: request.peerKey, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 25) },
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 1) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: safetyBenchmarkViolationsPageSchema },
        errorFactory: Carriers.GetCarrierSafetyBenchmarkViolationsError,
      },
      options,
    );
  }

  /**
   * Get carrier change-event and authority timeline
   *
   * @remarks
   * Merged chronological feed of carrier change events and authority history. Combines field-level
   * changes from monthly FMCSA census diffs (contact, address, fleet, operations, authority,
   * people) with authority history records.
   *
   * @returns Merged timeline of change events and authority actions
   *
   * @throws {@link Carriers.GetCarrierTimelineError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AlphaloopsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCarrierTimeline(
    request: Carriers.GetCarrierTimelineRequest,
    options?: RequestOptions,
  ): ApiPromise<TimelineResponse, Carriers.GetCarrierTimelineError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/carriers/{dot_number}/timeline"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "dot_number", value: request.dotNumber, schema: s.string() }],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 50) },
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
          { name: "category", value: request.category, schema: s.optional(s.string()) },
          { name: "date_from", value: request.dateFrom, schema: s.optional(s.dateOnly()) },
          { name: "date_to", value: request.dateTo, schema: s.optional(s.dateOnly()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: timelineResponseSchema },
        errorFactory: Carriers.GetCarrierTimelineError,
      },
      options,
    );
  }

  /**
   * Get carrier trailer fleet
   *
   * @remarks
   * Returns the carrier's registered trailer fleet. Includes VIN, manufacturer, type, and reefer
   * status.
   *
   * @returns Paginated trailer fleet
   *
   * @throws {@link Carriers.GetCarrierTrailersError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AlphaloopsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCarrierTrailers(
    request: Carriers.GetCarrierTrailersRequest,
    options?: RequestOptions,
  ): ApiPromise<TrailersResponse, Carriers.GetCarrierTrailersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/carriers/{dot_number}/trailers"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "dot_number", value: request.dotNumber, schema: s.string() }],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 50) },
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: trailersResponseSchema },
        errorFactory: Carriers.GetCarrierTrailersError,
      },
      options,
    );
  }

  /**
   * Get carrier truck (power unit) fleet
   *
   * @remarks
   * Returns the carrier's registered truck fleet. Includes VIN, make, model, engine specs, weight,
   * and manufacturing details.
   *
   * @returns Paginated truck fleet
   *
   * @throws {@link Carriers.GetCarrierTrucksError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AlphaloopsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCarrierTrucks(
    request: Carriers.GetCarrierTrucksRequest,
    options?: RequestOptions,
  ): ApiPromise<TrucksResponse, Carriers.GetCarrierTrucksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/carriers/{dot_number}/trucks"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "dot_number", value: request.dotNumber, schema: s.string() }],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 50) },
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: trucksResponseSchema },
        errorFactory: Carriers.GetCarrierTrucksError,
      },
      options,
    );
  }

  /**
   * Find carriers similar to a given carrier
   *
   * @remarks
   * Find carriers similar to the specified carrier based on fleet size, location, cargo type, and
   * other attributes.
   *
   * @returns Ranked list of similar carriers
   *
   * @throws {@link Carriers.GetSimilarCarriersError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AlphaloopsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSimilarCarriers(
    request: Carriers.GetSimilarCarriersRequest,
    options?: RequestOptions,
  ): ApiPromise<SimilarResponse, Carriers.GetSimilarCarriersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/carriers/{dot_number}/similar"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "dot_number", value: request.dotNumber, schema: s.string() }],
        query: [{ name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: similarResponseSchema },
        errorFactory: Carriers.GetSimilarCarriersError,
      },
      options,
    );
  }

  /**
   * Advanced filtered carrier search
   *
   * @remarks
   * Filtered search with include/exclude conditions, geo-radius search, sorting, and field
   * projection. No company name required — filter by state, fleet size, cargo type, technology,
   * authority status, revenue, and more.
   *
   * @returns Paginated, optionally field-projected carrier results
   *
   * @throws {@link Carriers.QueryCarriersError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AlphaloopsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  queryCarriers(
    request: Carriers.QueryCarriersRequest,
    options?: RequestOptions,
  ): ApiPromise<CarrierQueryResponse, Carriers.QueryCarriersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/carriers/query"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: carrierQueryRequestSchema },
      },
      {
        success: { kind: "json", schema: carrierQueryResponseSchema },
        errorFactory: Carriers.QueryCarriersError,
      },
      options,
    );
  }

  /**
   * Match a company to a carrier by name
   *
   * @remarks
   * Match a company to a carrier by name, domain, state, and city. Returns ranked results with a
   * confidence score. At minimum, company_name is required.
   *
   * @returns Paginated search results with confidence scores
   *
   * @throws {@link Carriers.SearchCarriersError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AlphaloopsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchCarriers(
    request: Carriers.SearchCarriersRequest,
    options?: RequestOptions,
  ): ApiPromise<CarrierSearchResponse, Carriers.SearchCarriersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/carriers/search"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "company_name", value: request.companyName, schema: s.string() },
          { name: "domain", value: request.domain, schema: s.optional(s.string()) },
          { name: "state", value: request.state, schema: s.optional(s.string()) },
          { name: "city", value: request.city, schema: s.optional(s.string()) },
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 1) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 10) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: carrierSearchResponseSchema },
        errorFactory: Carriers.SearchCarriersError,
      },
      options,
    );
  }
}

export namespace Carriers {
  export type GetCarrierAuthorityRequest = {
    /** The carrier's USDOT number */
    dotNumber: string;
    /** Results per page (default: 50) @default 50 */
    limit?: number;
    /** Number of results to skip (default: 0) @default 0 */
    offset?: number;
  };

  export class GetCarrierAuthorityError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCarrierAuthorityError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetCarrierByDotRequest = {
    /** The carrier's USDOT number */
    dotNumber: string;
    /**
     * Comma-separated list of fields to return (e.g. "legal_name,power_units,latitude,longitude").
     * Omit to return all fields.
     */
    fields?: string;
  };

  export class GetCarrierByDotError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCarrierByDotError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetCarrierByMcRequest = {
    /** The carrier's MC or MX docket number */
    mcNumber: string;
    /** Comma-separated list of fields to return. Omit to return all fields. */
    fields?: string;
  };

  export class GetCarrierByMcError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCarrierByMcError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetCarrierConnectionsRequest = {
    /** The carrier's USDOT number */
    dotNumber: string;
    /** Max results (default: 50, max: 200) @default 50 */
    limit?: number;
  };

  export const getCarrierConnectionsRequestSchema: Schema<GetCarrierConnectionsRequest> = s.lazySchema(() =>
    s.object<GetCarrierConnectionsRequest>({
      dotNumber: s.string(),
      limit: s.defaulted(s.int().check(s.lte(200)), 50),
    }),
  );

  export class GetCarrierConnectionsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCarrierConnectionsError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetCarrierCrashesRequest = {
    /** The carrier's USDOT number */
    dotNumber: string;
    /** Filter from date (ISO 8601, e.g. "2024-01-01") */
    startDate?: string;
    /** Filter to date (ISO 8601, e.g. "2024-12-31") */
    endDate?: string;
    /** Filter by severity */
    severity?: SeverityFatal;
    /** Page number (default: 1) @default 1 */
    page?: number;
    /** Results per page (default: 25, max: 100) @default 25 */
    limit?: number;
  };

  export const getCarrierCrashesRequestSchema: Schema<GetCarrierCrashesRequest> = s.lazySchema(() =>
    s.object<GetCarrierCrashesRequest>({
      dotNumber: s.string(),
      startDate: s.optional(s.dateOnly()),
      endDate: s.optional(s.dateOnly()),
      severity: s.optional(s.lazy(() => severityFatalSchema)),
      page: s.defaulted(s.int(), 1),
      limit: s.defaulted(s.int().check(s.lte(100)), 25),
    }),
  );

  export class GetCarrierCrashesError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCarrierCrashesError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetCarrierCustomDataRequest = {
    /** The carrier’s USDOT number */
    dotNumber: string;
  };

  export const getCarrierCustomDataRequestSchema: Schema<GetCarrierCustomDataRequest> = s.lazySchema(() =>
    s.object<GetCarrierCustomDataRequest>({
      dotNumber: s.string().check(s.pattern("^\\d{1,8}$")),
    }),
  );

  export class GetCarrierCustomDataError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCarrierCustomDataError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 503, kind: "error5", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetCarrierEquipmentForSaleRequest = {
    /** The carrier's USDOT number */
    dotNumber: string;
    /** Results per page (default: 25, max: 200) @default 25 */
    limit?: number;
    /** Page number (default: 1) @default 1 */
    page?: number;
  };

  export const getCarrierEquipmentForSaleRequestSchema: Schema<GetCarrierEquipmentForSaleRequest> =
    s.lazySchema(() =>
      s.object<GetCarrierEquipmentForSaleRequest>({
        dotNumber: s.string(),
        limit: s.defaulted(s.int().check(s.lte(200)), 25),
        page: s.defaulted(s.int(), 1),
      }),
    );

  export class GetCarrierEquipmentForSaleError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCarrierEquipmentForSaleError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetCarrierInspectionsRequest = {
    /** The carrier's USDOT number */
    dotNumber: string;
    /** Results per page (default: 50, max: 200) @default 50 */
    limit?: number;
    /** Number of results to skip (default: 0) @default 0 */
    offset?: number;
  };

  export const getCarrierInspectionsRequestSchema: Schema<GetCarrierInspectionsRequest> = s.lazySchema(() =>
    s.object<GetCarrierInspectionsRequest>({
      dotNumber: s.string(),
      limit: s.defaulted(s.int().check(s.lte(200)), 50),
      offset: s.defaulted(s.int(), 0),
    }),
  );

  export class GetCarrierInspectionsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCarrierInspectionsError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetCarrierInsuranceRequest = {
    /** The carrier's USDOT number */
    dotNumber: string;
    /** Results per page (default: 50, max: 500) @default 50 */
    limit?: number;
    /** Page number (default: 1) @default 1 */
    page?: number;
    /** Sort field @default SortBy.EffectiveDate */
    sortBy?: SortBy;
    /** Sort direction @default SortOrderVariantMzkjsf.Desc */
    sortOrder?: SortOrderVariantMzkjsf;
    /** Filter by insurance type code (e.g. BIPD, CARGO, BOND) */
    insuranceType?: string;
    /** Partial match on insurance company name */
    insurer?: string;
    /** Minimum BIPD dollar limit */
    minCoverage?: number;
    /** Effective date start (ISO date) */
    dateFrom?: string;
    /** Effective date end (ISO date) */
    dateTo?: string;
  };

  export const getCarrierInsuranceRequestSchema: Schema<GetCarrierInsuranceRequest> = s.lazySchema(() =>
    s.object<GetCarrierInsuranceRequest>({
      dotNumber: s.string(),
      limit: s.defaulted(s.int().check(s.lte(500)), 50),
      page: s.defaulted(s.int(), 1),
      sortBy: s.defaulted(sortBySchema, SortBy.EffectiveDate),
      sortOrder: s.defaulted(sortOrderVariantMzkjsfSchema, SortOrderVariantMzkjsf.Desc),
      insuranceType: s.optional(s.string()),
      insurer: s.optional(s.string()),
      minCoverage: s.optional(s.int()),
      dateFrom: s.optional(s.dateOnly()),
      dateTo: s.optional(s.dateOnly()),
    }),
  );

  export class GetCarrierInsuranceError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCarrierInsuranceError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetCarrierInsuranceByMcRequest = {
    /** MC docket number (numeric) */
    mcNumber: string;
    /** Results per page (default: 50, max: 500) @default 50 */
    limit?: number;
    /** Page number (default: 1) @default 1 */
    page?: number;
    /** Sort field @default SortBy.EffectiveDate */
    sortBy?: SortBy;
    /** Sort direction @default SortOrderVariantMzkjsf.Desc */
    sortOrder?: SortOrderVariantMzkjsf;
    /** Filter by insurance type code */
    insuranceType?: string;
    /** Partial match on insurance company name */
    insurer?: string;
    /** Minimum BIPD dollar limit */
    minCoverage?: number;
  };

  export const getCarrierInsuranceByMcRequestSchema: Schema<GetCarrierInsuranceByMcRequest> = s.lazySchema(
    () =>
      s.object<GetCarrierInsuranceByMcRequest>({
        mcNumber: s.string(),
        limit: s.defaulted(s.int().check(s.lte(500)), 50),
        page: s.defaulted(s.int(), 1),
        sortBy: s.defaulted(sortBySchema, SortBy.EffectiveDate),
        sortOrder: s.defaulted(sortOrderVariantMzkjsfSchema, SortOrderVariantMzkjsf.Desc),
        insuranceType: s.optional(s.string()),
        insurer: s.optional(s.string()),
        minCoverage: s.optional(s.int()),
      }),
  );

  export class GetCarrierInsuranceByMcError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCarrierInsuranceByMcError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetCarrierMcSalesRequest = {
    /** The carrier's USDOT number */
    dotNumber: number;
  };

  export class GetCarrierMcSalesError extends ApiError {
    declare readonly payload: Declared<"error", Error> | Declared<"error2", Error> | Undeclared;

    static readonly errors: ErrorDecoders<GetCarrierMcSalesError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetCarrierNewsRequest = {
    /** The carrier's USDOT number */
    dotNumber: string;
    /** Filter from date (ISO 8601) */
    startDate?: string;
    /** Filter to date (ISO 8601) */
    endDate?: string;
    /** Page number (default: 1) @default 1 */
    page?: number;
    /** Results per page (default: 25, max: 100) @default 25 */
    limit?: number;
  };

  export const getCarrierNewsRequestSchema: Schema<GetCarrierNewsRequest> = s.lazySchema(() =>
    s.object<GetCarrierNewsRequest>({
      dotNumber: s.string(),
      startDate: s.optional(s.dateOnly()),
      endDate: s.optional(s.dateOnly()),
      page: s.defaulted(s.int(), 1),
      limit: s.defaulted(s.int().check(s.lte(100)), 25),
    }),
  );

  export class GetCarrierNewsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCarrierNewsError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetCarrierOverviewRequest = {
    /** The carrier's USDOT number */
    dotNumber: string;
  };

  export class GetCarrierOverviewError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCarrierOverviewError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetCarrierRiskSignalsRequest = {
    /** The carrier's USDOT number */
    dotNumber: string;
    /**
     * Set to true to bypass the cached risk summary and regenerate it from current signals
     * (slower).
     *
     * @default false
     */
    forceRefresh?: boolean;
    /**
     * Set to false to skip the equipment-marketplace VIN lookup for a faster response.
     *
     * @default true
     */
    includeEquipment?: boolean;
  };

  export class GetCarrierRiskSignalsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCarrierRiskSignalsError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetCarrierSafetyBenchmarkRequest = {
    /** The carrier’s USDOT number */
    dotNumber: string;
    /**
     * Comparison lens — any group_type from GET /v1/peer-groups (33 lenses). Unknown values return
     * 400.
     *
     * @default "industry"
     */
    peerGroup?: string;
    /**
     * Comma-separated subset of: overall, categories, metrics, violations, flags (default: all
     * five)
     */
    include?: string;
    /**
     * Advanced: compare against a specific peer bucket (e.g. "2-5 Trucks | Local") instead of the
     * carrier’s own
     */
    peerKey?: string;
    /**
     * Max inline violation rows; page the /violations sub-resource for the full list
     *
     * @default 25
     */
    violationsLimit?: number;
  };

  export const getCarrierSafetyBenchmarkRequestSchema: Schema<GetCarrierSafetyBenchmarkRequest> =
    s.lazySchema(() =>
      s.object<GetCarrierSafetyBenchmarkRequest>({
        dotNumber: s.string().check(s.pattern("^\\d+$")),
        peerGroup: s.defaulted(s.string(), "industry"),
        include: s.optional(s.string()),
        peerKey: s.optional(s.string()),
        violationsLimit: s.defaulted(s.int().check(s.lte(100)), 25),
      }),
    );

  export class GetCarrierSafetyBenchmarkError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCarrierSafetyBenchmarkError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetCarrierSafetyBenchmarkViolationsRequest = {
    /** The carrier’s USDOT number */
    dotNumber: string;
    /**
     * Comparison lens — any group_type from GET /v1/peer-groups (33 lenses). Unknown values return
     * 400.
     *
     * @default "industry"
     */
    peerGroup?: string;
    /**
     * Advanced: compare against a specific peer bucket (e.g. "2-5 Trucks | Local") instead of the
     * carrier’s own
     */
    peerKey?: string;
    /** @default 25 */
    limit?: number;
    /** @default 1 */
    page?: number;
  };

  export const getCarrierSafetyBenchmarkViolationsRequestSchema: Schema<GetCarrierSafetyBenchmarkViolationsRequest> =
    s.lazySchema(() =>
      s.object<GetCarrierSafetyBenchmarkViolationsRequest>({
        dotNumber: s.string().check(s.pattern("^\\d+$")),
        peerGroup: s.defaulted(s.string(), "industry"),
        peerKey: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.lte(100)), 25),
        page: s.defaulted(s.int(), 1),
      }),
    );

  export class GetCarrierSafetyBenchmarkViolationsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCarrierSafetyBenchmarkViolationsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetCarrierTimelineRequest = {
    /** The carrier's USDOT number */
    dotNumber: string;
    /** Max results (default: 50, max: 200) @default 50 */
    limit?: number;
    /** Number of results to skip (default: 0) @default 0 */
    offset?: number;
    /** Comma-separated categories: contact, address, fleet, operations, authority, people */
    category?: string;
    /** Start date (ISO date) */
    dateFrom?: string;
    /** End date (ISO date) */
    dateTo?: string;
  };

  export const getCarrierTimelineRequestSchema: Schema<GetCarrierTimelineRequest> = s.lazySchema(() =>
    s.object<GetCarrierTimelineRequest>({
      dotNumber: s.string(),
      limit: s.defaulted(s.int().check(s.lte(200)), 50),
      offset: s.defaulted(s.int(), 0),
      category: s.optional(s.string()),
      dateFrom: s.optional(s.dateOnly()),
      dateTo: s.optional(s.dateOnly()),
    }),
  );

  export class GetCarrierTimelineError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCarrierTimelineError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetCarrierTrailersRequest = {
    /** The carrier's USDOT number */
    dotNumber: string;
    /** Results per page (default: 50, max: 200) @default 50 */
    limit?: number;
    /** Number of results to skip (default: 0) @default 0 */
    offset?: number;
  };

  export const getCarrierTrailersRequestSchema: Schema<GetCarrierTrailersRequest> = s.lazySchema(() =>
    s.object<GetCarrierTrailersRequest>({
      dotNumber: s.string(),
      limit: s.defaulted(s.int().check(s.lte(200)), 50),
      offset: s.defaulted(s.int(), 0),
    }),
  );

  export class GetCarrierTrailersError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCarrierTrailersError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetCarrierTrucksRequest = {
    /** The carrier's USDOT number */
    dotNumber: string;
    /** Results per page (default: 50, max: 200) @default 50 */
    limit?: number;
    /** Number of results to skip (default: 0) @default 0 */
    offset?: number;
  };

  export const getCarrierTrucksRequestSchema: Schema<GetCarrierTrucksRequest> = s.lazySchema(() =>
    s.object<GetCarrierTrucksRequest>({
      dotNumber: s.string(),
      limit: s.defaulted(s.int().check(s.lte(200)), 50),
      offset: s.defaulted(s.int(), 0),
    }),
  );

  export class GetCarrierTrucksError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCarrierTrucksError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetSimilarCarriersRequest = {
    /** The carrier's USDOT number */
    dotNumber: string;
    /** Max results (default: 20, max: 100) @default 20 */
    limit?: number;
  };

  export const getSimilarCarriersRequestSchema: Schema<GetSimilarCarriersRequest> = s.lazySchema(() =>
    s.object<GetSimilarCarriersRequest>({
      dotNumber: s.string(),
      limit: s.defaulted(s.int().check(s.lte(100)), 20),
    }),
  );

  export class GetSimilarCarriersError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSimilarCarriersError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type QueryCarriersRequest = {
    body: CarrierQueryRequest;
  };

  export class QueryCarriersError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<QueryCarriersError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type SearchCarriersRequest = {
    /** Company name to match against (fuzzy matching) */
    companyName: string;
    /** Company website domain (e.g. "swifttrans.com") — improves match accuracy */
    domain?: string;
    /** State abbreviation (e.g. "TX", "CA") */
    state?: string;
    /** City name (e.g. "Phoenix", "Dallas") */
    city?: string;
    /** Page number (default: 1) @default 1 */
    page?: number;
    /** Results per page (default: 10, max: 50) @default 10 */
    limit?: number;
  };

  export const searchCarriersRequestSchema: Schema<SearchCarriersRequest> = s.lazySchema(() =>
    s.object<SearchCarriersRequest>({
      companyName: s.string(),
      domain: s.optional(s.string()),
      state: s.optional(s.string()),
      city: s.optional(s.string()),
      page: s.defaulted(s.int(), 1),
      limit: s.defaulted(s.int().check(s.lte(50)), 10),
    }),
  );

  export class SearchCarriersError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchCarriersError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}

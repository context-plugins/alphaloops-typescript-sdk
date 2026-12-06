import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  contactSearchResponseSchema,
  type ContactSearchResponse,
} from "../models/contact-search-response.js";
import { enrichedContactInternalSchema, type EnrichedContact } from "../models/enriched-contact.js";
import { errorSchema, type Error } from "../models/error.js";
import { jobTitleLevelsSchema, type JobTitleLevels } from "../models/job-title-levels.js";
import type { Servers } from "../servers.js";

export class Contacts {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Enrich a contact profile
   *
   * @remarks
   * Returns verified emails, phone numbers, skills, full work history, education, and social
   * profiles. Consumes 1 enrichment credit per new lookup (cached results are free). Returns HTTP
   * 402 when credits are exhausted.
   *
   * @returns Enriched contact profile
   *
   * @throws {@link Contacts.EnrichContactError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AlphaloopsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enrichContact(
    request: Contacts.EnrichContactRequest,
    options?: RequestOptions,
  ): ApiPromise<EnrichedContact, Contacts.EnrichContactError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/contacts/{contact_id}/enrich"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "contact_id", value: request.contactId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: enrichedContactInternalSchema },
        errorFactory: Contacts.EnrichContactError,
      },
      options,
    );
  }

  /**
   * Find people at a carrier company
   *
   * @remarks
   * Returns professional profiles including name, title, seniority, social profiles, and industry.
   * Use dot_number or company_name to search. Note: This endpoint may return HTTP 202 with a
   * Retry-After header if contacts are still being fetched — retry after the specified delay.
   *
   * @returns Paginated contact results
   *
   * @throws {@link Contacts.SearchContactsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AlphaloopsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchContacts(
    request: Contacts.SearchContactsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ContactSearchResponse, Contacts.SearchContactsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/contacts/search"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "dot_number", value: request.dotNumber, schema: s.optional(s.string()) },
          { name: "company_name", value: request.companyName, schema: s.optional(s.string()) },
          { name: "job_title", value: request.jobTitle, schema: s.optional(s.string()) },
          {
            name: "job_title_levels",
            value: request.jobTitleLevels,
            schema: s.optional(s.lazy(() => jobTitleLevelsSchema)),
          },
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 1) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 25) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: contactSearchResponseSchema },
        errorFactory: Contacts.SearchContactsError,
      },
      options,
    );
  }
}

export namespace Contacts {
  export type EnrichContactRequest = {
    /** The contact ID returned from /v1/contacts/search */
    contactId: string;
  };

  export class EnrichContactError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<EnrichContactError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 402, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type SearchContactsRequest = {
    /** The carrier's USDOT number */
    dotNumber?: string;
    /** Company name to search (required if dot_number not provided) */
    companyName?: string;
    /** Filter by job title keyword (e.g. "safety", "operations") */
    jobTitle?: string;
    /** Filter by seniority level */
    jobTitleLevels?: JobTitleLevels;
    /** Page number (default: 1) @default 1 */
    page?: number;
    /** Results per page (default: 25, max: 100) @default 25 */
    limit?: number;
  };

  export const searchContactsRequestSchema: Schema<SearchContactsRequest> = s.lazySchema(() =>
    s.object<SearchContactsRequest>({
      dotNumber: s.optional(s.string()),
      companyName: s.optional(s.string()),
      jobTitle: s.optional(s.string()),
      jobTitleLevels: s.optional(s.lazy(() => jobTitleLevelsSchema)),
      page: s.defaulted(s.int(), 1),
      limit: s.defaulted(s.int().check(s.lte(100)), 25),
    }),
  );

  export class SearchContactsError extends ApiError {
    declare readonly payload: Declared<"error", Error> | Declared<"error2", Error> | Undeclared;

    static readonly errors: ErrorDecoders<SearchContactsError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}

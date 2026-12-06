import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { errorSchema, type Error } from "../models/error.js";
import { peerGroupsResponseSchema, type PeerGroupsResponse } from "../models/peer-groups-response.js";
import type { Servers } from "../servers.js";

export class PeerGroups {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List safety-benchmark peer lenses
   *
   * @remarks
   * The 33 peer framings accepted by the peer_group parameter: industry, 7 single axes, 21 axis
   * pairs, and the 4 canonical scoring groups the fixed grade is computed against. Static metadata
   * — call once to build a lens picker.
   *
   * @returns All peer-group definitions plus the reliability threshold
   *
   * @throws {@link PeerGroups.ListPeerGroupsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AlphaloopsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPeerGroups(options?: RequestOptions): ApiPromise<PeerGroupsResponse, PeerGroups.ListPeerGroupsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/peer-groups"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: peerGroupsResponseSchema },
        errorFactory: PeerGroups.ListPeerGroupsError,
      },
      options,
    );
  }
}

export namespace PeerGroups {
  export class ListPeerGroupsError extends ApiError {
    declare readonly payload: Declared<"error", Error> | Declared<"error2", Error> | Undeclared;

    static readonly errors: ErrorDecoders<ListPeerGroupsError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}

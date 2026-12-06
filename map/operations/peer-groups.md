<!-- Generated file — do not edit; regenerated with the SDK. -->

# PeerGroups — operations

Accessor: `client.peerGroups` · Source: `src/resources/peer-groups.ts` · 1 operation · Request and error types: namespace `PeerGroups`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `alphaloops`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listPeerGroups

- **Signature**: `listPeerGroups(options?: RequestOptions): ApiPromise<PeerGroupsResponse, PeerGroups.ListPeerGroupsError>`
- **Wire**: `GET /v1/peer-groups`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PeerGroupsResponse`
- **Error**: `AlphaloopsError` with `kind: "api"`, an instance of `PeerGroups.ListPeerGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `PeerGroupsResponse` | `peerGroupsResponseSchema` | `src/models/peer-groups-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |


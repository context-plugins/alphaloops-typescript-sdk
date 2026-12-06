<!-- Generated file — do not edit; regenerated with the SDK. -->

# Vins — operations

Accessor: `client.vins` · Source: `src/resources/vins.ts` · 2 operations · Request and error types: namespace `Vins`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `alphaloops`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### lookupVins

- **Signature**: `lookupVins(request?: Vins.LookupVinsRequest, options?: RequestOptions): ApiPromise<VinsResponse, Vins.LookupVinsError>`
- **Wire**: `GET /v1/vins`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `VinsResponse`
- **Error**: `AlphaloopsError` with `kind: "api"`, an instance of `Vins.LookupVinsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Vins.LookupVinsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `vin` | `query` | `string` | no |
| `vins` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `VinsResponse` | `vinsResponseSchema` | `src/models/vins-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### lookupVinsBatch

- **Signature**: `lookupVinsBatch(request: Vins.LookupVinsBatchRequest, options?: RequestOptions): ApiPromise<VinsResponse, Vins.LookupVinsBatchError>`
- **Wire**: `POST /v1/vins`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `VinsResponse`
- **Error**: `AlphaloopsError` with `kind: "api"`, an instance of `Vins.LookupVinsBatchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Vins.LookupVinsBatchRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `V1VinsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1VinsRequest` | `v1VinsRequestSchema` | `src/models/v1-vins-request.ts` |
| `VinsResponse` | `vinsResponseSchema` | `src/models/vins-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |


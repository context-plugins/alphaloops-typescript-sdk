<!-- Generated file — do not edit; regenerated with the SDK. -->

# CustomData — operations

Accessor: `client.customData` · Source: `src/resources/custom-data.ts` · 3 operations · Request and error types: namespace `CustomData`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `alphaloops`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getCustomDataFields

- **Signature**: `getCustomDataFields(options?: RequestOptions): ApiPromise<CustomDataFieldsResponse, CustomData.GetCustomDataFieldsError>`
- **Wire**: `GET /v1/custom-data/fields`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CustomDataFieldsResponse`
- **Error**: `AlphaloopsError` with `kind: "api"`, an instance of `CustomData.GetCustomDataFieldsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [429] `Error` · `"error3"` [503] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `CustomDataFieldsResponse` | `customDataFieldsResponseSchema` | `src/models/custom-data-fields-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### listCustomData

- **Signature**: `listCustomData(request?: CustomData.ListCustomDataRequest, options?: RequestOptions): ApiPromise<CustomDataCollectionResponse, CustomData.ListCustomDataError>`
- **Wire**: `GET /v1/custom-data`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CustomDataCollectionResponse`
- **Error**: `AlphaloopsError` with `kind: "api"`, an instance of `CustomData.ListCustomDataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [429] `Error` · `"error5"` [503] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomData.ListCustomDataRequest` (8):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `limit` | `query` | — | `number` | no | `100` |
| `page` | `query` | — | `number` | no | `1` |
| `cursor` | `query` | — | `string` | no | — |
| `dotNumber` | `query` | `dot_number` | `string` | no | — |
| `updatedAfter` | `query` | `updated_after` | `Date` (date-time) | no | — |
| `updatedBefore` | `query` | `updated_before` | `Date` (date-time) | no | — |
| `sortBy` | `query` | `sort_by` | `SortByAlphaLoopsFmcsaCarrierDataCustomDataApi` | no | `SortByAlphaLoopsFmcsaCarrierDataCustomDataApi.UpdatedAt` |
| `sortOrder` | `query` | `sort_order` | `SortOrder` | no | `SortOrder.Desc` |

| Type | Schema value | Source |
| --- | --- | --- |
| `SortByAlphaLoopsFmcsaCarrierDataCustomDataApi` | `sortByAlphaLoopsFmcsaCarrierDataCustomDataApiSchema` | `src/models/sort-by-alpha-loops-fmcsa-carrier-data-custom-data-api.ts` |
| `SortOrder` | `sortOrderSchema` | `src/models/sort-order.ts` |
| `CustomDataCollectionResponse` | `customDataCollectionResponseSchema` | `src/models/custom-data-collection-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### lookupCustomData

- **Signature**: `lookupCustomData(request: CustomData.LookupCustomDataRequest, options?: RequestOptions): ApiPromise<CustomDataLookupResponse, CustomData.LookupCustomDataError>`
- **Wire**: `POST /v1/custom-data/lookup`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CustomDataLookupResponse`
- **Error**: `AlphaloopsError` with `kind: "api"`, an instance of `CustomData.LookupCustomDataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [429] `Error` · `"error5"` [503] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomData.LookupCustomDataRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CustomDataLookupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CustomDataLookupRequest` | `customDataLookupRequestSchema` | `src/models/custom-data-lookup-request.ts` |
| `CustomDataLookupResponse` | `customDataLookupResponseSchema` | `src/models/custom-data-lookup-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |


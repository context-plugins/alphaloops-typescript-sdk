<!-- Generated file — do not edit; regenerated with the SDK. -->

# McSales — operations

Accessor: `client.mcSales` · Source: `src/resources/mc-sales.ts` · 1 operation · Request and error types: namespace `McSales`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `alphaloops`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listMcSales

- **Signature**: `listMcSales(request?: McSales.ListMcSalesRequest, options?: RequestOptions): ApiPromise<McSalesCollectionResponse, McSales.ListMcSalesError>`
- **Wire**: `GET /v1/mc-sales`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `McSalesCollectionResponse`
- **Error**: `AlphaloopsError` with `kind: "api"`, an instance of `McSales.ListMcSalesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `McSales.ListMcSalesRequest` (10):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `limit` | `query` | — | `number` | no | `25` |
| `page` | `query` | — | `number` | no | `1` |
| `sortBy` | `query` | `sort_by` | `SortByAlphaLoopsFmcsaCarrierDataMcSalesApi` | no | `SortByAlphaLoopsFmcsaCarrierDataMcSalesApi.UpdatedAt` |
| `sortOrder` | `query` | `sort_order` | `SortOrder` | no | `SortOrder.Desc` |
| `createdAfter` | `query` | `created_after` | `Date` (date-time) | no | — |
| `createdBefore` | `query` | `created_before` | `Date` (date-time) | no | — |
| `updatedAfter` | `query` | `updated_after` | `Date` (date-time) | no | — |
| `updatedBefore` | `query` | `updated_before` | `Date` (date-time) | no | — |
| `state` | `query` | — | `string` | no | — |
| `minConfidence` | `query` | `min_confidence` | `number` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `SortByAlphaLoopsFmcsaCarrierDataMcSalesApi` | `sortByAlphaLoopsFmcsaCarrierDataMcSalesApiSchema` | `src/models/sort-by-alpha-loops-fmcsa-carrier-data-mc-sales-api.ts` |
| `SortOrder` | `sortOrderSchema` | `src/models/sort-order.ts` |
| `McSalesCollectionResponse` | `mcSalesCollectionResponseSchema` | `src/models/mc-sales-collection-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |


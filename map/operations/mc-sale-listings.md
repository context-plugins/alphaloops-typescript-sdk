<!-- Generated file — do not edit; regenerated with the SDK. -->

# McSaleListings — operations

Accessor: `client.mcSaleListings` · Source: `src/resources/mc-sale-listings.ts` · 1 operation · Request and error types: namespace `McSaleListings`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `alphaloops`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listMcSaleListings

- **Signature**: `listMcSaleListings(request?: McSaleListings.ListMcSaleListingsRequest, options?: RequestOptions): ApiPromise<McSaleListingsFeedResponse, McSaleListings.ListMcSaleListingsError>`
- **Wire**: `GET /v1/mc-sale-listings`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `McSaleListingsFeedResponse`
- **Error**: `AlphaloopsError` with `kind: "api"`, an instance of `McSaleListings.ListMcSaleListingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `McSaleListings.ListMcSaleListingsRequest` (10):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `limit` | `query` | — | `number` | no | `25` |
| `cursor` | `query` | — | `string` | no | — |
| `source` | `query` | — | `string` | no | — |
| `postedAfter` | `query` | `posted_after` | `Date` (date-time) | no | — |
| `postedBefore` | `query` | `posted_before` | `Date` (date-time) | no | — |
| `state` | `query` | — | `string` | no | — |
| `minPrice` | `query` | `min_price` | `number` | no | — |
| `maxPrice` | `query` | `max_price` | `number` | no | — |
| `amazonStatus` | `query` | `amazon_status` | `string` | no | — |
| `highwaySetup` | `query` | `highway_setup` | `boolean` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `McSaleListingsFeedResponse` | `mcSaleListingsFeedResponseSchema` | `src/models/mc-sale-listings-feed-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |


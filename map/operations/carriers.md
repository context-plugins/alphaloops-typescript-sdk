<!-- Generated file — do not edit; regenerated with the SDK. -->

# Carriers — operations

Accessor: `client.carriers` · Source: `src/resources/carriers.ts` · 22 operations · Request and error types: namespace `Carriers`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `alphaloops`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getCarrierAuthority

- **Signature**: `getCarrierAuthority(request: Carriers.GetCarrierAuthorityRequest, options?: RequestOptions): ApiPromise<AuthorityResponse, Carriers.GetCarrierAuthorityError>`
- **Wire**: `GET /v1/carriers/{dot_number}/authority`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AuthorityResponse`
- **Error**: `AlphaloopsError` with `kind: "api"`, an instance of `Carriers.GetCarrierAuthorityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [404] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Carriers.GetCarrierAuthorityRequest` (3):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `dotNumber` | `path` | `dot_number` | `string` | yes | — |
| `limit` | `query` | — | `number` | no | `50` |
| `offset` | `query` | — | `number` | no | `0` |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuthorityResponse` | `authorityResponseSchema` | `src/models/authority-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getCarrierByDot

- **Signature**: `getCarrierByDot(request: Carriers.GetCarrierByDotRequest, options?: RequestOptions): ApiPromise<CarrierProfile, Carriers.GetCarrierByDotError>`
- **Wire**: `GET /v1/carriers/{dot_number}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CarrierProfile`
- **Error**: `AlphaloopsError` with `kind: "api"`, an instance of `Carriers.GetCarrierByDotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [404] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Carriers.GetCarrierByDotRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `dotNumber` | `path` | `dot_number` | `string` | yes |
| `fields` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CarrierProfile` | `carrierProfileSchema` | `src/models/carrier-profile.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getCarrierByMc

- **Signature**: `getCarrierByMc(request: Carriers.GetCarrierByMcRequest, options?: RequestOptions): ApiPromise<CarrierProfile, Carriers.GetCarrierByMcError>`
- **Wire**: `GET /v1/carriers/mc/{mc_number}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CarrierProfile`
- **Error**: `AlphaloopsError` with `kind: "api"`, an instance of `Carriers.GetCarrierByMcError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [404] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Carriers.GetCarrierByMcRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `mcNumber` | `path` | `mc_number` | `string` | yes |
| `fields` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CarrierProfile` | `carrierProfileSchema` | `src/models/carrier-profile.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getCarrierConnections

- **Signature**: `getCarrierConnections(request: Carriers.GetCarrierConnectionsRequest, options?: RequestOptions): ApiPromise<ConnectionsResponse, Carriers.GetCarrierConnectionsError>`
- **Wire**: `GET /v1/carriers/{dot_number}/connections`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ConnectionsResponse`
- **Error**: `AlphaloopsError` with `kind: "api"`, an instance of `Carriers.GetCarrierConnectionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [404] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Carriers.GetCarrierConnectionsRequest` (2):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `dotNumber` | `path` | `dot_number` | `string` | yes | — |
| `limit` | `query` | — | `number` | no | `50` |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConnectionsResponse` | `connectionsResponseSchema` | `src/models/connections-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getCarrierCrashes

- **Signature**: `getCarrierCrashes(request: Carriers.GetCarrierCrashesRequest, options?: RequestOptions): ApiPromise<CrashesResponse, Carriers.GetCarrierCrashesError>`
- **Wire**: `GET /v1/carriers/{dot_number}/crashes`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CrashesResponse`
- **Error**: `AlphaloopsError` with `kind: "api"`, an instance of `Carriers.GetCarrierCrashesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [404] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Carriers.GetCarrierCrashesRequest` (6):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `dotNumber` | `path` | `dot_number` | `string` | yes | — |
| `startDate` | `query` | `start_date` | `string` (date) | no | — |
| `endDate` | `query` | `end_date` | `string` (date) | no | — |
| `severity` | `query` | — | `SeverityFatal` | no | — |
| `page` | `query` | — | `number` | no | `1` |
| `limit` | `query` | — | `number` | no | `25` |

| Type | Schema value | Source |
| --- | --- | --- |
| `SeverityFatal` | `severityFatalSchema` | `src/models/severity-fatal.ts` |
| `CrashesResponse` | `crashesResponseSchema` | `src/models/crashes-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getCarrierCustomData

- **Signature**: `getCarrierCustomData(request: Carriers.GetCarrierCustomDataRequest, options?: RequestOptions): ApiPromise<CustomDataCarrierResponse, Carriers.GetCarrierCustomDataError>`
- **Wire**: `GET /v1/carriers/{dot_number}/custom-data`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CustomDataCarrierResponse`
- **Error**: `AlphaloopsError` with `kind: "api"`, an instance of `Carriers.GetCarrierCustomDataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [429] `Error` · `"error5"` [503] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Carriers.GetCarrierCustomDataRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `dotNumber` | `path` | `dot_number` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CustomDataCarrierResponse` | `customDataCarrierResponseSchema` | `src/models/custom-data-carrier-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getCarrierEquipmentForSale

- **Signature**: `getCarrierEquipmentForSale(request: Carriers.GetCarrierEquipmentForSaleRequest, options?: RequestOptions): ApiPromise<EquipmentForSaleResponse, Carriers.GetCarrierEquipmentForSaleError>`
- **Wire**: `GET /v1/carriers/{dot_number}/equipment-for-sale`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EquipmentForSaleResponse`
- **Error**: `AlphaloopsError` with `kind: "api"`, an instance of `Carriers.GetCarrierEquipmentForSaleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [404] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Carriers.GetCarrierEquipmentForSaleRequest` (3):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `dotNumber` | `path` | `dot_number` | `string` | yes | — |
| `limit` | `query` | — | `number` | no | `25` |
| `page` | `query` | — | `number` | no | `1` |

| Type | Schema value | Source |
| --- | --- | --- |
| `EquipmentForSaleResponse` | `equipmentForSaleResponseSchema` | `src/models/equipment-for-sale-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getCarrierInspections

- **Signature**: `getCarrierInspections(request: Carriers.GetCarrierInspectionsRequest, options?: RequestOptions): ApiPromise<InspectionsResponse, Carriers.GetCarrierInspectionsError>`
- **Wire**: `GET /v1/carriers/{dot_number}/inspections`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `InspectionsResponse`
- **Error**: `AlphaloopsError` with `kind: "api"`, an instance of `Carriers.GetCarrierInspectionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [404] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Carriers.GetCarrierInspectionsRequest` (3):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `dotNumber` | `path` | `dot_number` | `string` | yes | — |
| `limit` | `query` | — | `number` | no | `50` |
| `offset` | `query` | — | `number` | no | `0` |

| Type | Schema value | Source |
| --- | --- | --- |
| `InspectionsResponse` | `inspectionsResponseSchema` | `src/models/inspections-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getCarrierInsurance

- **Signature**: `getCarrierInsurance(request: Carriers.GetCarrierInsuranceRequest, options?: RequestOptions): ApiPromise<InsuranceResponse, Carriers.GetCarrierInsuranceError>`
- **Wire**: `GET /v1/carriers/{dot_number}/insurance`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `InsuranceResponse`
- **Error**: `AlphaloopsError` with `kind: "api"`, an instance of `Carriers.GetCarrierInsuranceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [404] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Carriers.GetCarrierInsuranceRequest` (10):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `dotNumber` | `path` | `dot_number` | `string` | yes | — |
| `limit` | `query` | — | `number` | no | `50` |
| `page` | `query` | — | `number` | no | `1` |
| `sortBy` | `query` | `sort_by` | `SortBy` | no | `SortBy.EffectiveDate` |
| `sortOrder` | `query` | `sort_order` | `SortOrderVariantMzkjsf` | no | `SortOrderVariantMzkjsf.Desc` |
| `insuranceType` | `query` | `insurance_type` | `string` | no | — |
| `insurer` | `query` | — | `string` | no | — |
| `minCoverage` | `query` | `min_coverage` | `number` | no | — |
| `dateFrom` | `query` | `date_from` | `string` (date) | no | — |
| `dateTo` | `query` | `date_to` | `string` (date) | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `SortBy` | `sortBySchema` | `src/models/sort-by.ts` |
| `SortOrderVariantMzkjsf` | `sortOrderVariantMzkjsfSchema` | `src/models/sort-order-variant-mzkjsf.ts` |
| `InsuranceResponse` | `insuranceResponseSchema` | `src/models/insurance-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getCarrierInsuranceByMc

- **Signature**: `getCarrierInsuranceByMc(request: Carriers.GetCarrierInsuranceByMcRequest, options?: RequestOptions): ApiPromise<InsuranceResponse, Carriers.GetCarrierInsuranceByMcError>`
- **Wire**: `GET /v1/carriers/mc/{mc_number}/insurance`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `InsuranceResponse`
- **Error**: `AlphaloopsError` with `kind: "api"`, an instance of `Carriers.GetCarrierInsuranceByMcError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [404] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Carriers.GetCarrierInsuranceByMcRequest` (8):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `mcNumber` | `path` | `mc_number` | `string` | yes | — |
| `limit` | `query` | — | `number` | no | `50` |
| `page` | `query` | — | `number` | no | `1` |
| `sortBy` | `query` | `sort_by` | `SortBy` | no | `SortBy.EffectiveDate` |
| `sortOrder` | `query` | `sort_order` | `SortOrderVariantMzkjsf` | no | `SortOrderVariantMzkjsf.Desc` |
| `insuranceType` | `query` | `insurance_type` | `string` | no | — |
| `insurer` | `query` | — | `string` | no | — |
| `minCoverage` | `query` | `min_coverage` | `number` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `SortBy` | `sortBySchema` | `src/models/sort-by.ts` |
| `SortOrderVariantMzkjsf` | `sortOrderVariantMzkjsfSchema` | `src/models/sort-order-variant-mzkjsf.ts` |
| `InsuranceResponse` | `insuranceResponseSchema` | `src/models/insurance-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getCarrierMcSales

- **Signature**: `getCarrierMcSales(request: Carriers.GetCarrierMcSalesRequest, options?: RequestOptions): ApiPromise<McSalesResponse, Carriers.GetCarrierMcSalesError>`
- **Wire**: `GET /v1/carriers/{dot_number}/mc-sales`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `McSalesResponse`
- **Error**: `AlphaloopsError` with `kind: "api"`, an instance of `Carriers.GetCarrierMcSalesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Carriers.GetCarrierMcSalesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `dotNumber` | `path` | `dot_number` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `McSalesResponse` | `mcSalesResponseSchema` | `src/models/mc-sales-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getCarrierNews

- **Signature**: `getCarrierNews(request: Carriers.GetCarrierNewsRequest, options?: RequestOptions): ApiPromise<NewsResponse, Carriers.GetCarrierNewsError>`
- **Wire**: `GET /v1/carriers/{dot_number}/news`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `NewsResponse`
- **Error**: `AlphaloopsError` with `kind: "api"`, an instance of `Carriers.GetCarrierNewsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [404] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Carriers.GetCarrierNewsRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `dotNumber` | `path` | `dot_number` | `string` | yes | — |
| `startDate` | `query` | `start_date` | `string` (date) | no | — |
| `endDate` | `query` | `end_date` | `string` (date) | no | — |
| `page` | `query` | — | `number` | no | `1` |
| `limit` | `query` | — | `number` | no | `25` |

| Type | Schema value | Source |
| --- | --- | --- |
| `NewsResponse` | `newsResponseSchema` | `src/models/news-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getCarrierOverview

- **Signature**: `getCarrierOverview(request: Carriers.GetCarrierOverviewRequest, options?: RequestOptions): ApiPromise<OverviewResponse, Carriers.GetCarrierOverviewError>`
- **Wire**: `GET /v1/carriers/{dot_number}/overview`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `OverviewResponse`
- **Error**: `AlphaloopsError` with `kind: "api"`, an instance of `Carriers.GetCarrierOverviewError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [404] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Carriers.GetCarrierOverviewRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `dotNumber` | `path` | `dot_number` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `OverviewResponse` | `overviewResponseSchema` | `src/models/overview-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getCarrierRiskSignals

- **Signature**: `getCarrierRiskSignals(request: Carriers.GetCarrierRiskSignalsRequest, options?: RequestOptions): ApiPromise<RiskSignalsResponse, Carriers.GetCarrierRiskSignalsError>`
- **Wire**: `GET /v1/carriers/{dot_number}/risk-signals`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `RiskSignalsResponse`
- **Error**: `AlphaloopsError` with `kind: "api"`, an instance of `Carriers.GetCarrierRiskSignalsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [404] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Carriers.GetCarrierRiskSignalsRequest` (3):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `dotNumber` | `path` | `dot_number` | `string` | yes | — |
| `forceRefresh` | `query` | `force_refresh` | `boolean` | no | `false` |
| `includeEquipment` | `query` | `include_equipment` | `boolean` | no | `true` |

| Type | Schema value | Source |
| --- | --- | --- |
| `RiskSignalsResponse` | `riskSignalsResponseSchema` | `src/models/risk-signals-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getCarrierSafetyBenchmark

- **Signature**: `getCarrierSafetyBenchmark(request: Carriers.GetCarrierSafetyBenchmarkRequest, options?: RequestOptions): ApiPromise<SafetyBenchmarkResponse, Carriers.GetCarrierSafetyBenchmarkError>`
- **Wire**: `GET /v1/carriers/{dot_number}/safety-benchmark`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SafetyBenchmarkResponse`
- **Error**: `AlphaloopsError` with `kind: "api"`, an instance of `Carriers.GetCarrierSafetyBenchmarkError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Carriers.GetCarrierSafetyBenchmarkRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `dotNumber` | `path` | `dot_number` | `string` | yes | — |
| `peerGroup` | `query` | `peer_group` | `string` | no | `"industry"` |
| `include` | `query` | — | `string` | no | — |
| `peerKey` | `query` | `peer_key` | `string` | no | — |
| `violationsLimit` | `query` | `violations_limit` | `number` | no | `25` |

| Type | Schema value | Source |
| --- | --- | --- |
| `SafetyBenchmarkResponse` | `safetyBenchmarkResponseSchema` | `src/models/safety-benchmark-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getCarrierSafetyBenchmarkViolations

- **Signature**: `getCarrierSafetyBenchmarkViolations(request: Carriers.GetCarrierSafetyBenchmarkViolationsRequest, options?: RequestOptions): ApiPromise<SafetyBenchmarkViolationsPage, Carriers.GetCarrierSafetyBenchmarkViolationsError>`
- **Wire**: `GET /v1/carriers/{dot_number}/safety-benchmark/violations`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SafetyBenchmarkViolationsPage`
- **Error**: `AlphaloopsError` with `kind: "api"`, an instance of `Carriers.GetCarrierSafetyBenchmarkViolationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Carriers.GetCarrierSafetyBenchmarkViolationsRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `dotNumber` | `path` | `dot_number` | `string` | yes | — |
| `peerGroup` | `query` | `peer_group` | `string` | no | `"industry"` |
| `peerKey` | `query` | `peer_key` | `string` | no | — |
| `limit` | `query` | — | `number` | no | `25` |
| `page` | `query` | — | `number` | no | `1` |

| Type | Schema value | Source |
| --- | --- | --- |
| `SafetyBenchmarkViolationsPage` | `safetyBenchmarkViolationsPageSchema` | `src/models/safety-benchmark-violations-page.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getCarrierTimeline

- **Signature**: `getCarrierTimeline(request: Carriers.GetCarrierTimelineRequest, options?: RequestOptions): ApiPromise<TimelineResponse, Carriers.GetCarrierTimelineError>`
- **Wire**: `GET /v1/carriers/{dot_number}/timeline`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TimelineResponse`
- **Error**: `AlphaloopsError` with `kind: "api"`, an instance of `Carriers.GetCarrierTimelineError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [404] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Carriers.GetCarrierTimelineRequest` (6):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `dotNumber` | `path` | `dot_number` | `string` | yes | — |
| `limit` | `query` | — | `number` | no | `50` |
| `offset` | `query` | — | `number` | no | `0` |
| `category` | `query` | — | `string` | no | — |
| `dateFrom` | `query` | `date_from` | `string` (date) | no | — |
| `dateTo` | `query` | `date_to` | `string` (date) | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimelineResponse` | `timelineResponseSchema` | `src/models/timeline-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getCarrierTrailers

- **Signature**: `getCarrierTrailers(request: Carriers.GetCarrierTrailersRequest, options?: RequestOptions): ApiPromise<TrailersResponse, Carriers.GetCarrierTrailersError>`
- **Wire**: `GET /v1/carriers/{dot_number}/trailers`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TrailersResponse`
- **Error**: `AlphaloopsError` with `kind: "api"`, an instance of `Carriers.GetCarrierTrailersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [404] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Carriers.GetCarrierTrailersRequest` (3):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `dotNumber` | `path` | `dot_number` | `string` | yes | — |
| `limit` | `query` | — | `number` | no | `50` |
| `offset` | `query` | — | `number` | no | `0` |

| Type | Schema value | Source |
| --- | --- | --- |
| `TrailersResponse` | `trailersResponseSchema` | `src/models/trailers-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getCarrierTrucks

- **Signature**: `getCarrierTrucks(request: Carriers.GetCarrierTrucksRequest, options?: RequestOptions): ApiPromise<TrucksResponse, Carriers.GetCarrierTrucksError>`
- **Wire**: `GET /v1/carriers/{dot_number}/trucks`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TrucksResponse`
- **Error**: `AlphaloopsError` with `kind: "api"`, an instance of `Carriers.GetCarrierTrucksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [404] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Carriers.GetCarrierTrucksRequest` (3):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `dotNumber` | `path` | `dot_number` | `string` | yes | — |
| `limit` | `query` | — | `number` | no | `50` |
| `offset` | `query` | — | `number` | no | `0` |

| Type | Schema value | Source |
| --- | --- | --- |
| `TrucksResponse` | `trucksResponseSchema` | `src/models/trucks-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getSimilarCarriers

- **Signature**: `getSimilarCarriers(request: Carriers.GetSimilarCarriersRequest, options?: RequestOptions): ApiPromise<SimilarResponse, Carriers.GetSimilarCarriersError>`
- **Wire**: `GET /v1/carriers/{dot_number}/similar`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SimilarResponse`
- **Error**: `AlphaloopsError` with `kind: "api"`, an instance of `Carriers.GetSimilarCarriersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [404] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Carriers.GetSimilarCarriersRequest` (2):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `dotNumber` | `path` | `dot_number` | `string` | yes | — |
| `limit` | `query` | — | `number` | no | `20` |

| Type | Schema value | Source |
| --- | --- | --- |
| `SimilarResponse` | `similarResponseSchema` | `src/models/similar-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### queryCarriers

- **Signature**: `queryCarriers(request: Carriers.QueryCarriersRequest, options?: RequestOptions): ApiPromise<CarrierQueryResponse, Carriers.QueryCarriersError>`
- **Wire**: `POST /v1/carriers/query`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CarrierQueryResponse`
- **Error**: `AlphaloopsError` with `kind: "api"`, an instance of `Carriers.QueryCarriersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Carriers.QueryCarriersRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CarrierQueryRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CarrierQueryRequest` | `carrierQueryRequestSchema` | `src/models/carrier-query-request.ts` |
| `CarrierQueryResponse` | `carrierQueryResponseSchema` | `src/models/carrier-query-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### searchCarriers

- **Signature**: `searchCarriers(request: Carriers.SearchCarriersRequest, options?: RequestOptions): ApiPromise<CarrierSearchResponse, Carriers.SearchCarriersError>`
- **Wire**: `GET /v1/carriers/search`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CarrierSearchResponse`
- **Error**: `AlphaloopsError` with `kind: "api"`, an instance of `Carriers.SearchCarriersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Carriers.SearchCarriersRequest` (6):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `companyName` | `query` | `company_name` | `string` | yes | — |
| `domain` | `query` | — | `string` | no | — |
| `state` | `query` | — | `string` | no | — |
| `city` | `query` | — | `string` | no | — |
| `page` | `query` | — | `number` | no | `1` |
| `limit` | `query` | — | `number` | no | `10` |

| Type | Schema value | Source |
| --- | --- | --- |
| `CarrierSearchResponse` | `carrierSearchResponseSchema` | `src/models/carrier-search-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |


<!-- Generated file — do not edit; regenerated with the SDK. -->

# Inspections — operations

Accessor: `client.inspections` · Source: `src/resources/inspections.ts` · 2 operations · Request and error types: namespace `Inspections`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `alphaloops`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getInspectionViolations

- **Signature**: `getInspectionViolations(request: Inspections.GetInspectionViolationsRequest, options?: RequestOptions): ApiPromise<ViolationsResponse, Inspections.GetInspectionViolationsError>`
- **Wire**: `GET /v1/inspections/{inspection_id}/violations`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ViolationsResponse`
- **Error**: `AlphaloopsError` with `kind: "api"`, an instance of `Inspections.GetInspectionViolationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [404] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Inspections.GetInspectionViolationsRequest` (3):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `inspectionId` | `path` | `inspection_id` | `string` | yes | — |
| `page` | `query` | — | `number` | no | `1` |
| `limit` | `query` | — | `number` | no | `25` |

| Type | Schema value | Source |
| --- | --- | --- |
| `ViolationsResponse` | `violationsResponseSchema` | `src/models/violations-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getVinInspectionHistory

- **Signature**: `getVinInspectionHistory(request: Inspections.GetVinInspectionHistoryRequest, options?: RequestOptions): ApiPromise<VinInspectionResponse, Inspections.GetVinInspectionHistoryError>`
- **Wire**: `GET /v1/inspections/vin/{vin}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `VinInspectionResponse`
- **Error**: `AlphaloopsError` with `kind: "api"`, an instance of `Inspections.GetVinInspectionHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [404] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Inspections.GetVinInspectionHistoryRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `vin` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `VinInspectionResponse` | `vinInspectionResponseSchema` | `src/models/vin-inspection-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |


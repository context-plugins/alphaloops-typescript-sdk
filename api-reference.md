# Reference

> Source: [AlphaloopsClient](src/client.ts)

## Carriers

> Source: [Carriers](src/resources/carriers.ts)

<details>
<summary><code>getCarrierAuthority(request: Carriers.GetCarrierAuthorityRequest, options?: RequestOptions): ApiPromise&lt;AuthorityResponse, Carriers.GetCarrierAuthorityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns all authority actions including grants, revocations, and reinstatements.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.carriers.getCarrierAuthority({ dotNumber: "some example string" });
  // TODO: Handle 'response' of type AuthorityResponse
} catch (err) {
  // TODO: Handle 'err' of type Carriers.GetCarrierAuthorityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.carriers.getCarrierAuthority({ dotNumber: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AuthorityResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dotNumber</code> | <code>string</code> | The carrier's USDOT number |
| <code>limit?</code> | <code>number</code> | Results per page (default: 50)<br>**Default**: 50 |
| <code>offset?</code> | <code>number</code> | Number of results to skip (default: 0)<br>**Default**: 0 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.carriers.getCarrierAuthority(request)`

- **OnSuccess**: <code>[AuthorityResponse](src/models/authority-response.ts)</code>
- **OnError**: throws <code>[Carriers.GetCarrierAuthorityError](src/resources/carriers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.carriers.getCarrierAuthority(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AuthorityResponse, Carriers.GetCarrierAuthorityError&gt;</code>, with `result.value` of type <code>[AuthorityResponse](src/models/authority-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlphaloopsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCarrierByDot(request: Carriers.GetCarrierByDotRequest, options?: RequestOptions): ApiPromise&lt;CarrierProfile, Carriers.GetCarrierByDotError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the full carrier profile with 200+ fields including identity, authority, safety, fleet, technology stack, and contacts. Use the fields parameter to project only the fields you need.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.carriers.getCarrierByDot({ dotNumber: "some example string" });
  // TODO: Handle 'response' of type CarrierProfile
} catch (err) {
  // TODO: Handle 'err' of type Carriers.GetCarrierByDotError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.carriers.getCarrierByDot({ dotNumber: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CarrierProfile
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dotNumber</code> | <code>string</code> | The carrier's USDOT number |
| <code>fields?</code> | <code>string</code> | Comma-separated list of fields to return (e.g. "legal_name,power_units,latitude,longitude"). Omit to return all fields. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.carriers.getCarrierByDot(request)`

- **OnSuccess**: <code>[CarrierProfile](src/models/carrier-profile.ts)</code>
- **OnError**: throws <code>[Carriers.GetCarrierByDotError](src/resources/carriers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.carriers.getCarrierByDot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CarrierProfile, Carriers.GetCarrierByDotError&gt;</code>, with `result.value` of type <code>[CarrierProfile](src/models/carrier-profile.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlphaloopsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCarrierByMc(request: Carriers.GetCarrierByMcRequest, options?: RequestOptions): ApiPromise&lt;CarrierProfile, Carriers.GetCarrierByMcError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the full carrier profile (same fields as the DOT lookup). Supports the same ?fields= projection parameter.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.carriers.getCarrierByMc({ mcNumber: "some example string" });
  // TODO: Handle 'response' of type CarrierProfile
} catch (err) {
  // TODO: Handle 'err' of type Carriers.GetCarrierByMcError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.carriers.getCarrierByMc({ mcNumber: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CarrierProfile
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>mcNumber</code> | <code>string</code> | The carrier's MC or MX docket number |
| <code>fields?</code> | <code>string</code> | Comma-separated list of fields to return. Omit to return all fields. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.carriers.getCarrierByMc(request)`

- **OnSuccess**: <code>[CarrierProfile](src/models/carrier-profile.ts)</code>
- **OnError**: throws <code>[Carriers.GetCarrierByMcError](src/resources/carriers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.carriers.getCarrierByMc(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CarrierProfile, Carriers.GetCarrierByMcError&gt;</code>, with `result.value` of type <code>[CarrierProfile](src/models/carrier-profile.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlphaloopsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCarrierConnections(request: Carriers.GetCarrierConnectionsRequest, options?: RequestOptions): ApiPromise&lt;ConnectionsResponse, Carriers.GetCarrierConnectionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve a carrier's corporate connections graph — shared officers, addresses, phones, emails, and equipment linking it to other carriers.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.carriers.getCarrierConnections({ dotNumber: "some example string" });
  // TODO: Handle 'response' of type ConnectionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Carriers.GetCarrierConnectionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.carriers
  .getCarrierConnections({ dotNumber: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ConnectionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dotNumber</code> | <code>string</code> | The carrier's USDOT number |
| <code>limit?</code> | <code>number</code> | Max results (default: 50, max: 200)<br>**Default**: 50 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.carriers.getCarrierConnections(request)`

- **OnSuccess**: <code>[ConnectionsResponse](src/models/connections-response.ts)</code>
- **OnError**: throws <code>[Carriers.GetCarrierConnectionsError](src/resources/carriers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.carriers.getCarrierConnections(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ConnectionsResponse, Carriers.GetCarrierConnectionsError&gt;</code>, with `result.value` of type <code>[ConnectionsResponse](src/models/connections-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlphaloopsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCarrierCrashes(request: Carriers.GetCarrierCrashesRequest, options?: RequestOptions): ApiPromise&lt;CrashesResponse, Carriers.GetCarrierCrashesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns reported crash history with details, severity, and contributing factors.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.carriers.getCarrierCrashes({ dotNumber: "some example string" });
  // TODO: Handle 'response' of type CrashesResponse
} catch (err) {
  // TODO: Handle 'err' of type Carriers.GetCarrierCrashesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.carriers.getCarrierCrashes({ dotNumber: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CrashesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dotNumber</code> | <code>string</code> | The carrier's USDOT number |
| <code>startDate?</code> | <code>string</code> (date) | Filter from date (ISO 8601, e.g. "2024-01-01") |
| <code>endDate?</code> | <code>string</code> (date) | Filter to date (ISO 8601, e.g. "2024-12-31") |
| <code>severity?</code> | <code>[SeverityFatal](src/models/severity-fatal.ts)</code> | Filter by severity |
| <code>page?</code> | <code>number</code> | Page number (default: 1)<br>**Default**: 1 |
| <code>limit?</code> | <code>number</code> | Results per page (default: 25, max: 100)<br>**Default**: 25 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.carriers.getCarrierCrashes(request)`

- **OnSuccess**: <code>[CrashesResponse](src/models/crashes-response.ts)</code>
- **OnError**: throws <code>[Carriers.GetCarrierCrashesError](src/resources/carriers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.carriers.getCarrierCrashes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CrashesResponse, Carriers.GetCarrierCrashesError&gt;</code>, with `result.value` of type <code>[CrashesResponse](src/models/crashes-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlphaloopsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCarrierCustomData(request: Carriers.GetCarrierCustomDataRequest, options?: RequestOptions): ApiPromise&lt;CustomDataCarrierResponse, Carriers.GetCarrierCustomDataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The account’s custom-data record for one carrier. A miss returns 200 with found: false, never 404. Leading-zero requests are retried with zeros stripped (one direction only); the response echoes the requested dot_number.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.carriers.getCarrierCustomData({ dotNumber: "some example string" });
  // TODO: Handle 'response' of type CustomDataCarrierResponse
} catch (err) {
  // TODO: Handle 'err' of type Carriers.GetCarrierCustomDataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.carriers.getCarrierCustomData({ dotNumber: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CustomDataCarrierResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dotNumber</code> | <code>string</code> | The carrier’s USDOT number |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.carriers.getCarrierCustomData(request)`

- **OnSuccess**: <code>[CustomDataCarrierResponse](src/models/custom-data-carrier-response.ts)</code>
- **OnError**: throws <code>[Carriers.GetCarrierCustomDataError](src/resources/carriers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.carriers.getCarrierCustomData(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CustomDataCarrierResponse, Carriers.GetCarrierCustomDataError&gt;</code>, with `result.value` of type <code>[CustomDataCarrierResponse](src/models/custom-data-carrier-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlphaloopsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCarrierEquipmentForSale(request: Carriers.GetCarrierEquipmentForSaleRequest, options?: RequestOptions): ApiPromise&lt;EquipmentForSaleResponse, Carriers.GetCarrierEquipmentForSaleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cross-references the VINs this carrier has been inspected with against a marketplace dataset of trucks and trailers currently (or recently) listed for sale. Returns one row per matching VIN, sorted by most recent inspection date. Empty results are common.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.carriers.getCarrierEquipmentForSale({ dotNumber: "some example string" });
  // TODO: Handle 'response' of type EquipmentForSaleResponse
} catch (err) {
  // TODO: Handle 'err' of type Carriers.GetCarrierEquipmentForSaleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.carriers
  .getCarrierEquipmentForSale({ dotNumber: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EquipmentForSaleResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dotNumber</code> | <code>string</code> | The carrier's USDOT number |
| <code>limit?</code> | <code>number</code> | Results per page (default: 25, max: 200)<br>**Default**: 25 |
| <code>page?</code> | <code>number</code> | Page number (default: 1)<br>**Default**: 1 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.carriers.getCarrierEquipmentForSale(request)`

- **OnSuccess**: <code>[EquipmentForSaleResponse](src/models/equipment-for-sale-response.ts)</code>
- **OnError**: throws <code>[Carriers.GetCarrierEquipmentForSaleError](src/resources/carriers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.carriers.getCarrierEquipmentForSale(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EquipmentForSaleResponse, Carriers.GetCarrierEquipmentForSaleError&gt;</code>, with `result.value` of type <code>[EquipmentForSaleResponse](src/models/equipment-for-sale-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlphaloopsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCarrierInspections(request: Carriers.GetCarrierInspectionsRequest, options?: RequestOptions): ApiPromise&lt;InspectionsResponse, Carriers.GetCarrierInspectionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns roadside inspection history with metadata and out-of-service counts. Use /v1/inspections/{inspection_id}/violations to get violation details for a specific inspection.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.carriers.getCarrierInspections({ dotNumber: "some example string" });
  // TODO: Handle 'response' of type InspectionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Carriers.GetCarrierInspectionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.carriers
  .getCarrierInspections({ dotNumber: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type InspectionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dotNumber</code> | <code>string</code> | The carrier's USDOT number |
| <code>limit?</code> | <code>number</code> | Results per page (default: 50, max: 200)<br>**Default**: 50 |
| <code>offset?</code> | <code>number</code> | Number of results to skip (default: 0)<br>**Default**: 0 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.carriers.getCarrierInspections(request)`

- **OnSuccess**: <code>[InspectionsResponse](src/models/inspections-response.ts)</code>
- **OnError**: throws <code>[Carriers.GetCarrierInspectionsError](src/resources/carriers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.carriers.getCarrierInspections(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;InspectionsResponse, Carriers.GetCarrierInspectionsError&gt;</code>, with `result.value` of type <code>[InspectionsResponse](src/models/inspections-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlphaloopsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCarrierInsurance(request: Carriers.GetCarrierInsuranceRequest, options?: RequestOptions): ApiPromise&lt;InsuranceResponse, Carriers.GetCarrierInsuranceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve insurance filings (BIPD, cargo, bond) for a carrier from the FMCSA insurance table. Includes policy numbers, coverage limits, and insurer details.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.carriers.getCarrierInsurance({ dotNumber: "some example string" });
  // TODO: Handle 'response' of type InsuranceResponse
} catch (err) {
  // TODO: Handle 'err' of type Carriers.GetCarrierInsuranceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.carriers.getCarrierInsurance({ dotNumber: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type InsuranceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dotNumber</code> | <code>string</code> | The carrier's USDOT number |
| <code>limit?</code> | <code>number</code> | Results per page (default: 50, max: 500)<br>**Default**: 50 |
| <code>page?</code> | <code>number</code> | Page number (default: 1)<br>**Default**: 1 |
| <code>sortBy?</code> | <code>[SortBy](src/models/sort-by.ts)</code> | Sort field<br>**Default**: "effective_date" |
| <code>sortOrder?</code> | <code>[SortOrderVariantMzkjsf](src/models/sort-order-variant-mzkjsf.ts)</code> | Sort direction<br>**Default**: "desc" |
| <code>insuranceType?</code> | <code>string</code> | Filter by insurance type code (e.g. BIPD, CARGO, BOND) |
| <code>insurer?</code> | <code>string</code> | Partial match on insurance company name |
| <code>minCoverage?</code> | <code>number</code> | Minimum BIPD dollar limit |
| <code>dateFrom?</code> | <code>string</code> (date) | Effective date start (ISO date) |
| <code>dateTo?</code> | <code>string</code> (date) | Effective date end (ISO date) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.carriers.getCarrierInsurance(request)`

- **OnSuccess**: <code>[InsuranceResponse](src/models/insurance-response.ts)</code>
- **OnError**: throws <code>[Carriers.GetCarrierInsuranceError](src/resources/carriers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.carriers.getCarrierInsurance(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;InsuranceResponse, Carriers.GetCarrierInsuranceError&gt;</code>, with `result.value` of type <code>[InsuranceResponse](src/models/insurance-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlphaloopsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCarrierInsuranceByMc(request: Carriers.GetCarrierInsuranceByMcRequest, options?: RequestOptions): ApiPromise&lt;InsuranceResponse, Carriers.GetCarrierInsuranceByMcError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve insurance filings by MC docket number. Same response shape and filters as the DOT-based insurance endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.carriers.getCarrierInsuranceByMc({ mcNumber: "some example string" });
  // TODO: Handle 'response' of type InsuranceResponse
} catch (err) {
  // TODO: Handle 'err' of type Carriers.GetCarrierInsuranceByMcError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.carriers
  .getCarrierInsuranceByMc({ mcNumber: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type InsuranceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>mcNumber</code> | <code>string</code> | MC docket number (numeric) |
| <code>limit?</code> | <code>number</code> | Results per page (default: 50, max: 500)<br>**Default**: 50 |
| <code>page?</code> | <code>number</code> | Page number (default: 1)<br>**Default**: 1 |
| <code>sortBy?</code> | <code>[SortBy](src/models/sort-by.ts)</code> | Sort field<br>**Default**: "effective_date" |
| <code>sortOrder?</code> | <code>[SortOrderVariantMzkjsf](src/models/sort-order-variant-mzkjsf.ts)</code> | Sort direction<br>**Default**: "desc" |
| <code>insuranceType?</code> | <code>string</code> | Filter by insurance type code |
| <code>insurer?</code> | <code>string</code> | Partial match on insurance company name |
| <code>minCoverage?</code> | <code>number</code> | Minimum BIPD dollar limit |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.carriers.getCarrierInsuranceByMc(request)`

- **OnSuccess**: <code>[InsuranceResponse](src/models/insurance-response.ts)</code>
- **OnError**: throws <code>[Carriers.GetCarrierInsuranceByMcError](src/resources/carriers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.carriers.getCarrierInsuranceByMc(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;InsuranceResponse, Carriers.GetCarrierInsuranceByMcError&gt;</code>, with `result.value` of type <code>[InsuranceResponse](src/models/insurance-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlphaloopsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCarrierMcSales(request: Carriers.GetCarrierMcSalesRequest, options?: RequestOptions): ApiPromise&lt;McSalesResponse, Carriers.GetCarrierMcSalesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns any authority-for-sale listings (Facebook groups, Telegram channels, BizBuySell, etc.) linked to this carrier's DOT number, with seller info, asking prices, post URLs, and matching reasoning. Returns found: false with mc_sale: null when no listings are linked.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.carriers.getCarrierMcSales({ dotNumber: 1 });
  // TODO: Handle 'response' of type McSalesResponse
} catch (err) {
  // TODO: Handle 'err' of type Carriers.GetCarrierMcSalesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.carriers.getCarrierMcSales({ dotNumber: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type McSalesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dotNumber</code> | <code>number</code> | The carrier's USDOT number |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.carriers.getCarrierMcSales(request)`

- **OnSuccess**: <code>[McSalesResponse](src/models/mc-sales-response.ts)</code>
- **OnError**: throws <code>[Carriers.GetCarrierMcSalesError](src/resources/carriers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.carriers.getCarrierMcSales(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;McSalesResponse, Carriers.GetCarrierMcSalesError&gt;</code>, with `result.value` of type <code>[McSalesResponse](src/models/mc-sales-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlphaloopsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCarrierNews(request: Carriers.GetCarrierNewsRequest, options?: RequestOptions): ApiPromise&lt;NewsResponse, Carriers.GetCarrierNewsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns recent news articles and press mentions related to the carrier.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.carriers.getCarrierNews({ dotNumber: "some example string" });
  // TODO: Handle 'response' of type NewsResponse
} catch (err) {
  // TODO: Handle 'err' of type Carriers.GetCarrierNewsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.carriers.getCarrierNews({ dotNumber: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type NewsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dotNumber</code> | <code>string</code> | The carrier's USDOT number |
| <code>startDate?</code> | <code>string</code> (date) | Filter from date (ISO 8601) |
| <code>endDate?</code> | <code>string</code> (date) | Filter to date (ISO 8601) |
| <code>page?</code> | <code>number</code> | Page number (default: 1)<br>**Default**: 1 |
| <code>limit?</code> | <code>number</code> | Results per page (default: 25, max: 100)<br>**Default**: 25 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.carriers.getCarrierNews(request)`

- **OnSuccess**: <code>[NewsResponse](src/models/news-response.ts)</code>
- **OnError**: throws <code>[Carriers.GetCarrierNewsError](src/resources/carriers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.carriers.getCarrierNews(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;NewsResponse, Carriers.GetCarrierNewsError&gt;</code>, with `result.value` of type <code>[NewsResponse](src/models/news-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlphaloopsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCarrierOverview(request: Carriers.GetCarrierOverviewRequest, options?: RequestOptions): ApiPromise&lt;OverviewResponse, Carriers.GetCarrierOverviewError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns an AI-generated summary overview of a carrier including key highlights.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.carriers.getCarrierOverview({ dotNumber: "some example string" });
  // TODO: Handle 'response' of type OverviewResponse
} catch (err) {
  // TODO: Handle 'err' of type Carriers.GetCarrierOverviewError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.carriers.getCarrierOverview({ dotNumber: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type OverviewResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dotNumber</code> | <code>string</code> | The carrier's USDOT number |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.carriers.getCarrierOverview(request)`

- **OnSuccess**: <code>[OverviewResponse](src/models/overview-response.ts)</code>
- **OnError**: throws <code>[Carriers.GetCarrierOverviewError](src/resources/carriers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.carriers.getCarrierOverview(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;OverviewResponse, Carriers.GetCarrierOverviewError&gt;</code>, with `result.value` of type <code>[OverviewResponse](src/models/overview-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlphaloopsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCarrierRiskSignals(request: Carriers.GetCarrierRiskSignalsRequest, options?: RequestOptions): ApiPromise&lt;RiskSignalsResponse, Carriers.GetCarrierRiskSignalsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Aggregated carrier risk assessment in a single call. Returns an AI-generated risk score (0-10) and level, plus six signal categories — authority-for-sale listings, equipment-for-sale marketplace matches, financial-distress indicators, fraud/chameleon patterns, historical authority/insurance/change-event patterns, and recent news sentiment. Each category carries a derived level of "high", "medium", "clear", or "unknown". The risk summary is cached; pass force_refresh=true to force regeneration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.carriers.getCarrierRiskSignals({ dotNumber: "some example string" });
  // TODO: Handle 'response' of type RiskSignalsResponse
} catch (err) {
  // TODO: Handle 'err' of type Carriers.GetCarrierRiskSignalsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.carriers
  .getCarrierRiskSignals({ dotNumber: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RiskSignalsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dotNumber</code> | <code>string</code> | The carrier's USDOT number |
| <code>forceRefresh?</code> | <code>boolean</code> | Set to true to bypass the cached risk summary and regenerate it from current signals (slower).<br>**Default**: false |
| <code>includeEquipment?</code> | <code>boolean</code> | Set to false to skip the equipment-marketplace VIN lookup for a faster response.<br>**Default**: true |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.carriers.getCarrierRiskSignals(request)`

- **OnSuccess**: <code>[RiskSignalsResponse](src/models/risk-signals-response.ts)</code>
- **OnError**: throws <code>[Carriers.GetCarrierRiskSignalsError](src/resources/carriers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.carriers.getCarrierRiskSignals(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RiskSignalsResponse, Carriers.GetCarrierRiskSignalsError&gt;</code>, with `result.value` of type <code>[RiskSignalsResponse](src/models/risk-signals-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlphaloopsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCarrierSafetyBenchmark(request: Carriers.GetCarrierSafetyBenchmarkRequest, options?: RequestOptions): ApiPromise&lt;SafetyBenchmarkResponse, Carriers.GetCarrierSafetyBenchmarkError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A carrier’s safety standing: a FIXED overall score and letter grade (computed once against the canonical peer model — it never changes with the lens) plus a peer comparison re-framed against whichever peer_group you pick. Percentiles are always oriented so 100 is best. Check peer_group.reliable before presenting comparisons; thin buckets (n < 384) are returned flagged, never hidden. Data refreshes weekly (as_of). 404 no_benchmark means the carrier has no inspection history, not an invalid DOT.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.carriers.getCarrierSafetyBenchmark({ dotNumber: "some example string" });
  // TODO: Handle 'response' of type SafetyBenchmarkResponse
} catch (err) {
  // TODO: Handle 'err' of type Carriers.GetCarrierSafetyBenchmarkError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.carriers
  .getCarrierSafetyBenchmark({ dotNumber: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SafetyBenchmarkResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dotNumber</code> | <code>string</code> | The carrier’s USDOT number |
| <code>peerGroup?</code> | <code>string</code> | Comparison lens — any group_type from GET /v1/peer-groups (33 lenses). Unknown values return 400.<br>**Default**: "industry" |
| <code>include?</code> | <code>string</code> | Comma-separated subset of: overall, categories, metrics, violations, flags (default: all five) |
| <code>peerKey?</code> | <code>string</code> | Advanced: compare against a specific peer bucket (e.g. "2-5 Trucks \| Local") instead of the carrier’s own |
| <code>violationsLimit?</code> | <code>number</code> | Max inline violation rows; page the /violations sub-resource for the full list<br>**Default**: 25 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.carriers.getCarrierSafetyBenchmark(request)`

- **OnSuccess**: <code>[SafetyBenchmarkResponse](src/models/safety-benchmark-response.ts)</code>
- **OnError**: throws <code>[Carriers.GetCarrierSafetyBenchmarkError](src/resources/carriers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.carriers.getCarrierSafetyBenchmark(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SafetyBenchmarkResponse, Carriers.GetCarrierSafetyBenchmarkError&gt;</code>, with `result.value` of type <code>[SafetyBenchmarkResponse](src/models/safety-benchmark-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlphaloopsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCarrierSafetyBenchmarkViolations(request: Carriers.GetCarrierSafetyBenchmarkViolationsRequest, options?: RequestOptions): ApiPromise&lt;SafetyBenchmarkViolationsPage, Carriers.GetCarrierSafetyBenchmarkViolationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The violations section of the safety benchmark on its own, paginated. Same peer framing and row shape as the parent endpoint, sorted worst over-index first.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.carriers.getCarrierSafetyBenchmarkViolations({
    dotNumber: "some example string",
  });
  // TODO: Handle 'response' of type SafetyBenchmarkViolationsPage
} catch (err) {
  // TODO: Handle 'err' of type Carriers.GetCarrierSafetyBenchmarkViolationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.carriers
  .getCarrierSafetyBenchmarkViolations({ dotNumber: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SafetyBenchmarkViolationsPage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dotNumber</code> | <code>string</code> | The carrier’s USDOT number |
| <code>peerGroup?</code> | <code>string</code> | Comparison lens — any group_type from GET /v1/peer-groups (33 lenses). Unknown values return 400.<br>**Default**: "industry" |
| <code>peerKey?</code> | <code>string</code> | Advanced: compare against a specific peer bucket (e.g. "2-5 Trucks \| Local") instead of the carrier’s own |
| <code>limit?</code> | <code>number</code> | -<br>**Default**: 25 |
| <code>page?</code> | <code>number</code> | -<br>**Default**: 1 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.carriers.getCarrierSafetyBenchmarkViolations(request)`

- **OnSuccess**: <code>[SafetyBenchmarkViolationsPage](src/models/safety-benchmark-violations-page.ts)</code>
- **OnError**: throws <code>[Carriers.GetCarrierSafetyBenchmarkViolationsError](src/resources/carriers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.carriers.getCarrierSafetyBenchmarkViolations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SafetyBenchmarkViolationsPage, Carriers.GetCarrierSafetyBenchmarkViolationsError&gt;</code>, with `result.value` of type <code>[SafetyBenchmarkViolationsPage](src/models/safety-benchmark-violations-page.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlphaloopsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCarrierTimeline(request: Carriers.GetCarrierTimelineRequest, options?: RequestOptions): ApiPromise&lt;TimelineResponse, Carriers.GetCarrierTimelineError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Merged chronological feed of carrier change events and authority history. Combines field-level changes from monthly FMCSA census diffs (contact, address, fleet, operations, authority, people) with authority history records.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.carriers.getCarrierTimeline({ dotNumber: "some example string" });
  // TODO: Handle 'response' of type TimelineResponse
} catch (err) {
  // TODO: Handle 'err' of type Carriers.GetCarrierTimelineError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.carriers.getCarrierTimeline({ dotNumber: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TimelineResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dotNumber</code> | <code>string</code> | The carrier's USDOT number |
| <code>limit?</code> | <code>number</code> | Max results (default: 50, max: 200)<br>**Default**: 50 |
| <code>offset?</code> | <code>number</code> | Number of results to skip (default: 0)<br>**Default**: 0 |
| <code>category?</code> | <code>string</code> | Comma-separated categories: contact, address, fleet, operations, authority, people |
| <code>dateFrom?</code> | <code>string</code> (date) | Start date (ISO date) |
| <code>dateTo?</code> | <code>string</code> (date) | End date (ISO date) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.carriers.getCarrierTimeline(request)`

- **OnSuccess**: <code>[TimelineResponse](src/models/timeline-response.ts)</code>
- **OnError**: throws <code>[Carriers.GetCarrierTimelineError](src/resources/carriers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.carriers.getCarrierTimeline(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TimelineResponse, Carriers.GetCarrierTimelineError&gt;</code>, with `result.value` of type <code>[TimelineResponse](src/models/timeline-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlphaloopsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCarrierTrailers(request: Carriers.GetCarrierTrailersRequest, options?: RequestOptions): ApiPromise&lt;TrailersResponse, Carriers.GetCarrierTrailersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the carrier's registered trailer fleet. Includes VIN, manufacturer, type, and reefer status.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.carriers.getCarrierTrailers({ dotNumber: "some example string" });
  // TODO: Handle 'response' of type TrailersResponse
} catch (err) {
  // TODO: Handle 'err' of type Carriers.GetCarrierTrailersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.carriers.getCarrierTrailers({ dotNumber: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TrailersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dotNumber</code> | <code>string</code> | The carrier's USDOT number |
| <code>limit?</code> | <code>number</code> | Results per page (default: 50, max: 200)<br>**Default**: 50 |
| <code>offset?</code> | <code>number</code> | Number of results to skip (default: 0)<br>**Default**: 0 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.carriers.getCarrierTrailers(request)`

- **OnSuccess**: <code>[TrailersResponse](src/models/trailers-response.ts)</code>
- **OnError**: throws <code>[Carriers.GetCarrierTrailersError](src/resources/carriers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.carriers.getCarrierTrailers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TrailersResponse, Carriers.GetCarrierTrailersError&gt;</code>, with `result.value` of type <code>[TrailersResponse](src/models/trailers-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlphaloopsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCarrierTrucks(request: Carriers.GetCarrierTrucksRequest, options?: RequestOptions): ApiPromise&lt;TrucksResponse, Carriers.GetCarrierTrucksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the carrier's registered truck fleet. Includes VIN, make, model, engine specs, weight, and manufacturing details.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.carriers.getCarrierTrucks({ dotNumber: "some example string" });
  // TODO: Handle 'response' of type TrucksResponse
} catch (err) {
  // TODO: Handle 'err' of type Carriers.GetCarrierTrucksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.carriers.getCarrierTrucks({ dotNumber: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TrucksResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dotNumber</code> | <code>string</code> | The carrier's USDOT number |
| <code>limit?</code> | <code>number</code> | Results per page (default: 50, max: 200)<br>**Default**: 50 |
| <code>offset?</code> | <code>number</code> | Number of results to skip (default: 0)<br>**Default**: 0 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.carriers.getCarrierTrucks(request)`

- **OnSuccess**: <code>[TrucksResponse](src/models/trucks-response.ts)</code>
- **OnError**: throws <code>[Carriers.GetCarrierTrucksError](src/resources/carriers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.carriers.getCarrierTrucks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TrucksResponse, Carriers.GetCarrierTrucksError&gt;</code>, with `result.value` of type <code>[TrucksResponse](src/models/trucks-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlphaloopsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSimilarCarriers(request: Carriers.GetSimilarCarriersRequest, options?: RequestOptions): ApiPromise&lt;SimilarResponse, Carriers.GetSimilarCarriersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Find carriers similar to the specified carrier based on fleet size, location, cargo type, and other attributes.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.carriers.getSimilarCarriers({ dotNumber: "some example string" });
  // TODO: Handle 'response' of type SimilarResponse
} catch (err) {
  // TODO: Handle 'err' of type Carriers.GetSimilarCarriersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.carriers.getSimilarCarriers({ dotNumber: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SimilarResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dotNumber</code> | <code>string</code> | The carrier's USDOT number |
| <code>limit?</code> | <code>number</code> | Max results (default: 20, max: 100)<br>**Default**: 20 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.carriers.getSimilarCarriers(request)`

- **OnSuccess**: <code>[SimilarResponse](src/models/similar-response.ts)</code>
- **OnError**: throws <code>[Carriers.GetSimilarCarriersError](src/resources/carriers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.carriers.getSimilarCarriers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SimilarResponse, Carriers.GetSimilarCarriersError&gt;</code>, with `result.value` of type <code>[SimilarResponse](src/models/similar-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlphaloopsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>queryCarriers(request: Carriers.QueryCarriersRequest, options?: RequestOptions): ApiPromise&lt;CarrierQueryResponse, Carriers.QueryCarriersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Filtered search with include/exclude conditions, geo-radius search, sorting, and field projection. No company name required — filter by state, fleet size, cargo type, technology, authority status, revenue, and more.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.carriers.queryCarriers({ body: {} });
  // TODO: Handle 'response' of type CarrierQueryResponse
} catch (err) {
  // TODO: Handle 'err' of type Carriers.QueryCarriersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.carriers.queryCarriers({ body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CarrierQueryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[CarrierQueryRequest](src/models/carrier-query-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.carriers.queryCarriers(request)`

- **OnSuccess**: <code>[CarrierQueryResponse](src/models/carrier-query-response.ts)</code>
- **OnError**: throws <code>[Carriers.QueryCarriersError](src/resources/carriers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.carriers.queryCarriers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CarrierQueryResponse, Carriers.QueryCarriersError&gt;</code>, with `result.value` of type <code>[CarrierQueryResponse](src/models/carrier-query-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlphaloopsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>searchCarriers(request: Carriers.SearchCarriersRequest, options?: RequestOptions): ApiPromise&lt;CarrierSearchResponse, Carriers.SearchCarriersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Match a company to a carrier by name, domain, state, and city. Returns ranked results with a confidence score. At minimum, company_name is required.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.carriers.searchCarriers({ companyName: "some example string" });
  // TODO: Handle 'response' of type CarrierSearchResponse
} catch (err) {
  // TODO: Handle 'err' of type Carriers.SearchCarriersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.carriers.searchCarriers({ companyName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CarrierSearchResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>companyName</code> | <code>string</code> | Company name to match against (fuzzy matching) |
| <code>domain?</code> | <code>string</code> | Company website domain (e.g. "swifttrans.com") — improves match accuracy |
| <code>state?</code> | <code>string</code> | State abbreviation (e.g. "TX", "CA") |
| <code>city?</code> | <code>string</code> | City name (e.g. "Phoenix", "Dallas") |
| <code>page?</code> | <code>number</code> | Page number (default: 1)<br>**Default**: 1 |
| <code>limit?</code> | <code>number</code> | Results per page (default: 10, max: 50)<br>**Default**: 10 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.carriers.searchCarriers(request)`

- **OnSuccess**: <code>[CarrierSearchResponse](src/models/carrier-search-response.ts)</code>
- **OnError**: throws <code>[Carriers.SearchCarriersError](src/resources/carriers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.carriers.searchCarriers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CarrierSearchResponse, Carriers.SearchCarriersError&gt;</code>, with `result.value` of type <code>[CarrierSearchResponse](src/models/carrier-search-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlphaloopsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Contacts

> Source: [Contacts](src/resources/contacts.ts)

<details>
<summary><code>enrichContact(request: Contacts.EnrichContactRequest, options?: RequestOptions): ApiPromise&lt;EnrichedContact, Contacts.EnrichContactError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns verified emails, phone numbers, skills, full work history, education, and social profiles. Consumes 1 enrichment credit per new lookup (cached results are free). Returns HTTP 402 when credits are exhausted.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.enrichContact({ contactId: "some example string" });
  // TODO: Handle 'response' of type EnrichedContact
} catch (err) {
  // TODO: Handle 'err' of type Contacts.EnrichContactError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts.enrichContact({ contactId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EnrichedContact
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>contactId</code> | <code>string</code> | The contact ID returned from /v1/contacts/search |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.enrichContact(request)`

- **OnSuccess**: <code>[EnrichedContact](src/models/enriched-contact.ts)</code>
- **OnError**: throws <code>[Contacts.EnrichContactError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.enrichContact(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EnrichedContact, Contacts.EnrichContactError&gt;</code>, with `result.value` of type <code>[EnrichedContact](src/models/enriched-contact.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlphaloopsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>searchContacts(request?: Contacts.SearchContactsRequest, options?: RequestOptions): ApiPromise&lt;ContactSearchResponse, Contacts.SearchContactsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns professional profiles including name, title, seniority, social profiles, and industry. Use dot_number or company_name to search. Note: This endpoint may return HTTP 202 with a Retry-After header if contacts are still being fetched — retry after the specified delay.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.searchContacts();
  // TODO: Handle 'response' of type ContactSearchResponse
} catch (err) {
  // TODO: Handle 'err' of type Contacts.SearchContactsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts.searchContacts().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContactSearchResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dotNumber?</code> | <code>string</code> | The carrier's USDOT number |
| <code>companyName?</code> | <code>string</code> | Company name to search (required if dot_number not provided) |
| <code>jobTitle?</code> | <code>string</code> | Filter by job title keyword (e.g. "safety", "operations") |
| <code>jobTitleLevels?</code> | <code>[JobTitleLevels](src/models/job-title-levels.ts)</code> | Filter by seniority level |
| <code>page?</code> | <code>number</code> | Page number (default: 1)<br>**Default**: 1 |
| <code>limit?</code> | <code>number</code> | Results per page (default: 25, max: 100)<br>**Default**: 25 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.searchContacts(request)`

- **OnSuccess**: <code>[ContactSearchResponse](src/models/contact-search-response.ts)</code>
- **OnError**: throws <code>[Contacts.SearchContactsError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.searchContacts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContactSearchResponse, Contacts.SearchContactsError&gt;</code>, with `result.value` of type <code>[ContactSearchResponse](src/models/contact-search-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlphaloopsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CustomData

> Source: [CustomData](src/resources/custom-data.ts)

<details>
<summary><code>getCustomDataFields(options?: RequestOptions): ApiPromise&lt;CustomDataFieldsResponse, CustomData.GetCustomDataFieldsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Whether custom data is enabled for the calling account, and the schema of the exposed fields. Safe capability probe: a key without custom data receives 200 with custom_data_enabled: false, never 403. Call this before using the custom-data endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customData.getCustomDataFields();
  // TODO: Handle 'response' of type CustomDataFieldsResponse
} catch (err) {
  // TODO: Handle 'err' of type CustomData.GetCustomDataFieldsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customData.getCustomDataFields().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CustomDataFieldsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customData.getCustomDataFields()`

- **OnSuccess**: <code>[CustomDataFieldsResponse](src/models/custom-data-fields-response.ts)</code>
- **OnError**: throws <code>[CustomData.GetCustomDataFieldsError](src/resources/custom-data.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customData.getCustomDataFields().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CustomDataFieldsResponse, CustomData.GetCustomDataFieldsError&gt;</code>, with `result.value` of type <code>[CustomDataFieldsResponse](src/models/custom-data-fields-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlphaloopsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCustomData(request?: CustomData.ListCustomDataRequest, options?: RequestOptions): ApiPromise&lt;CustomDataCollectionResponse, CustomData.ListCustomDataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Paginated collection of the account’s custom-data records. Page mode for browsing; cursor (keyset) mode — required for full exports — forces dot_number ascending order (lexicographic; dot_number is a string). Use updated_after for incremental sync after an initial export. Full exports typically exceed the default daily quota; contact support to arrange a limit increase first.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customData.listCustomData();
  // TODO: Handle 'response' of type CustomDataCollectionResponse
} catch (err) {
  // TODO: Handle 'err' of type CustomData.ListCustomDataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customData.listCustomData().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CustomDataCollectionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>limit?</code> | <code>number</code> | -<br>**Default**: 100 |
| <code>page?</code> | <code>number</code> | 1-based. Mutually exclusive with cursor (400 if both are sent).<br>**Default**: 1 |
| <code>cursor?</code> | <code>string</code> | Opaque next_cursor from a previous response. Follow until has_more is false. |
| <code>dotNumber?</code> | <code>string</code> | Comma-separated list of up to 50 DOT numbers (each 1-8 digits); use POST /v1/custom-data/lookup for larger batches |
| <code>updatedAfter?</code> | <code>Date</code> (date-time) | ISO-8601; records loaded on/after |
| <code>updatedBefore?</code> | <code>Date</code> (date-time) | ISO-8601; date-only values include the whole day |
| <code>sortBy?</code> | <code>[SortByAlphaLoopsFmcsaCarrierDataCustomDataApi](src/models/sort-by-alpha-loops-fmcsa-carrier-data-custom-data-api.ts)</code> | Ignored in cursor mode; other values return 400<br>**Default**: "updated_at" |
| <code>sortOrder?</code> | <code>[SortOrder](src/models/sort-order.ts)</code> | -<br>**Default**: "desc" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customData.listCustomData(request)`

- **OnSuccess**: <code>[CustomDataCollectionResponse](src/models/custom-data-collection-response.ts)</code>
- **OnError**: throws <code>[CustomData.ListCustomDataError](src/resources/custom-data.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customData.listCustomData(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CustomDataCollectionResponse, CustomData.ListCustomDataError&gt;</code>, with `result.value` of type <code>[CustomDataCollectionResponse](src/models/custom-data-collection-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlphaloopsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>lookupCustomData(request: CustomData.LookupCustomDataRequest, options?: RequestOptions): ApiPromise&lt;CustomDataLookupResponse, CustomData.LookupCustomDataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Custom-data records for up to 500 DOT numbers in one call. Records come back under the requested DOT number; misses are listed in missing_dot_numbers. Optional fields projection narrows the returned custom_data keys.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customData.lookupCustomData({
    body: { dotNumbers: ["some example string"] },
  });
  // TODO: Handle 'response' of type CustomDataLookupResponse
} catch (err) {
  // TODO: Handle 'err' of type CustomData.LookupCustomDataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customData
  .lookupCustomData({ body: { dotNumbers: ["some example string"] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CustomDataLookupResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[CustomDataLookupRequest](src/models/custom-data-lookup-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customData.lookupCustomData(request)`

- **OnSuccess**: <code>[CustomDataLookupResponse](src/models/custom-data-lookup-response.ts)</code>
- **OnError**: throws <code>[CustomData.LookupCustomDataError](src/resources/custom-data.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customData.lookupCustomData(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CustomDataLookupResponse, CustomData.LookupCustomDataError&gt;</code>, with `result.value` of type <code>[CustomDataLookupResponse](src/models/custom-data-lookup-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlphaloopsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Inspections

> Source: [Inspections](src/resources/inspections.ts)

<details>
<summary><code>getInspectionViolations(request: Inspections.GetInspectionViolationsRequest, options?: RequestOptions): ApiPromise&lt;ViolationsResponse, Inspections.GetInspectionViolationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve all violations from a specific roadside inspection. Use the inspection report number returned from the Inspections endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.inspections.getInspectionViolations({ inspectionId: "some example string" });
  // TODO: Handle 'response' of type ViolationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Inspections.GetInspectionViolationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.inspections
  .getInspectionViolations({ inspectionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ViolationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>inspectionId</code> | <code>string</code> | The inspection report number |
| <code>page?</code> | <code>number</code> | Page number (default: 1)<br>**Default**: 1 |
| <code>limit?</code> | <code>number</code> | Results per page (default: 25, max: 100)<br>**Default**: 25 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.inspections.getInspectionViolations(request)`

- **OnSuccess**: <code>[ViolationsResponse](src/models/violations-response.ts)</code>
- **OnError**: throws <code>[Inspections.GetInspectionViolationsError](src/resources/inspections.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.inspections.getInspectionViolations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ViolationsResponse, Inspections.GetInspectionViolationsError&gt;</code>, with `result.value` of type <code>[ViolationsResponse](src/models/violations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlphaloopsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getVinInspectionHistory(request: Inspections.GetVinInspectionHistoryRequest, options?: RequestOptions): ApiPromise&lt;VinInspectionResponse, Inspections.GetVinInspectionHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Look up the inspection history for a VIN. Returns the unique DOT numbers the VIN has been associated with (with last date seen on each), plus the unique FIPS-coded county locations where the VIN has been inspected. Capped at the 5,000 most-recent inspections; successful responses are edge-cached for 24h.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.inspections.getVinInspectionHistory({ vin: "some example string" });
  // TODO: Handle 'response' of type VinInspectionResponse
} catch (err) {
  // TODO: Handle 'err' of type Inspections.GetVinInspectionHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.inspections.getVinInspectionHistory({ vin: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type VinInspectionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>vin</code> | <code>string</code> | Vehicle Identification Number (case-insensitive — normalized to uppercase server-side) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.inspections.getVinInspectionHistory(request)`

- **OnSuccess**: <code>[VinInspectionResponse](src/models/vin-inspection-response.ts)</code>
- **OnError**: throws <code>[Inspections.GetVinInspectionHistoryError](src/resources/inspections.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.inspections.getVinInspectionHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;VinInspectionResponse, Inspections.GetVinInspectionHistoryError&gt;</code>, with `result.value` of type <code>[VinInspectionResponse](src/models/vin-inspection-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlphaloopsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## McSaleListings

> Source: [McSaleListings](src/resources/mc-sale-listings.ts)

<details>
<summary><code>listMcSaleListings(request?: McSaleListings.ListMcSaleListingsRequest, options?: RequestOptions): ApiPromise&lt;McSaleListingsFeedResponse, McSaleListings.ListMcSaleListingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cursor-paginated feed of raw listings across all monitored sale channels and marketplaces, independent of carrier resolution. Ordered posted-at descending; follow next_cursor until has_more is false. Offset/page params return 400.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.mcSaleListings.listMcSaleListings();
  // TODO: Handle 'response' of type McSaleListingsFeedResponse
} catch (err) {
  // TODO: Handle 'err' of type McSaleListings.ListMcSaleListingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mcSaleListings.listMcSaleListings().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type McSaleListingsFeedResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>limit?</code> | <code>number</code> | -<br>**Default**: 25 |
| <code>cursor?</code> | <code>string</code> | Opaque next_cursor from a previous response |
| <code>source?</code> | <code>string</code> | Comma-separated subset of: facebook_group, facebook_page, telegram, mcxchange, bizbuysell |
| <code>postedAfter?</code> | <code>Date</code> (date-time) | - |
| <code>postedBefore?</code> | <code>Date</code> (date-time) | - |
| <code>state?</code> | <code>string</code> | 2-letter authority state extracted from the post |
| <code>minPrice?</code> | <code>number</code> | Only listings with a parsed price >= this (parsed prices are bounded $1-$1M) |
| <code>maxPrice?</code> | <code>number</code> | - |
| <code>amazonStatus?</code> | <code>string</code> | Live \| Suspended \| Not Applicable — sources without Amazon metadata are excluded when set |
| <code>highwaySetup?</code> | <code>boolean</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mcSaleListings.listMcSaleListings(request)`

- **OnSuccess**: <code>[McSaleListingsFeedResponse](src/models/mc-sale-listings-feed-response.ts)</code>
- **OnError**: throws <code>[McSaleListings.ListMcSaleListingsError](src/resources/mc-sale-listings.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mcSaleListings.listMcSaleListings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;McSaleListingsFeedResponse, McSaleListings.ListMcSaleListingsError&gt;</code>, with `result.value` of type <code>[McSaleListingsFeedResponse](src/models/mc-sale-listings-feed-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlphaloopsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## McSales

> Source: [McSales](src/resources/mc-sales.ts)

<details>
<summary><code>listMcSales(request?: McSales.ListMcSalesRequest, options?: RequestOptions): ApiPromise&lt;McSalesCollectionResponse, McSales.ListMcSalesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Paginated collection of every carrier-resolved authority-for-sale record (one row per DOT), same row shape as /v1/carriers/{dot_number}/mc-sales. Built for bulk export and incremental sync: pass updated_after with sort_by=updated_at&sort_order=asc to sync changes since your last pull.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.mcSales.listMcSales();
  // TODO: Handle 'response' of type McSalesCollectionResponse
} catch (err) {
  // TODO: Handle 'err' of type McSales.ListMcSalesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mcSales.listMcSales().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type McSalesCollectionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>limit?</code> | <code>number</code> | -<br>**Default**: 25 |
| <code>page?</code> | <code>number</code> | -<br>**Default**: 1 |
| <code>sortBy?</code> | <code>[SortByAlphaLoopsFmcsaCarrierDataMcSalesApi](src/models/sort-by-alpha-loops-fmcsa-carrier-data-mc-sales-api.ts)</code> | -<br>**Default**: "updated_at" |
| <code>sortOrder?</code> | <code>[SortOrder](src/models/sort-order.ts)</code> | -<br>**Default**: "desc" |
| <code>createdAfter?</code> | <code>Date</code> (date-time) | - |
| <code>createdBefore?</code> | <code>Date</code> (date-time) | - |
| <code>updatedAfter?</code> | <code>Date</code> (date-time) | - |
| <code>updatedBefore?</code> | <code>Date</code> (date-time) | - |
| <code>state?</code> | <code>string</code> | 2-letter carrier state |
| <code>minConfidence?</code> | <code>number</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mcSales.listMcSales(request)`

- **OnSuccess**: <code>[McSalesCollectionResponse](src/models/mc-sales-collection-response.ts)</code>
- **OnError**: throws <code>[McSales.ListMcSalesError](src/resources/mc-sales.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mcSales.listMcSales(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;McSalesCollectionResponse, McSales.ListMcSalesError&gt;</code>, with `result.value` of type <code>[McSalesCollectionResponse](src/models/mc-sales-collection-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlphaloopsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## PeerGroups

> Source: [PeerGroups](src/resources/peer-groups.ts)

<details>
<summary><code>listPeerGroups(options?: RequestOptions): ApiPromise&lt;PeerGroupsResponse, PeerGroups.ListPeerGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The 33 peer framings accepted by the peer_group parameter: industry, 7 single axes, 21 axis pairs, and the 4 canonical scoring groups the fixed grade is computed against. Static metadata — call once to build a lens picker.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.peerGroups.listPeerGroups();
  // TODO: Handle 'response' of type PeerGroupsResponse
} catch (err) {
  // TODO: Handle 'err' of type PeerGroups.ListPeerGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.peerGroups.listPeerGroups().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PeerGroupsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.peerGroups.listPeerGroups()`

- **OnSuccess**: <code>[PeerGroupsResponse](src/models/peer-groups-response.ts)</code>
- **OnError**: throws <code>[PeerGroups.ListPeerGroupsError](src/resources/peer-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.peerGroups.listPeerGroups().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PeerGroupsResponse, PeerGroups.ListPeerGroupsError&gt;</code>, with `result.value` of type <code>[PeerGroupsResponse](src/models/peer-groups-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlphaloopsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Vins

> Source: [Vins](src/resources/vins.ts)

<details>
<summary><code>lookupVins(request?: Vins.LookupVinsRequest, options?: RequestOptions): ApiPromise&lt;VinsResponse, Vins.LookupVinsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

For each VIN, returns its FMCSA inspection-unit history, most recent sighting, every DOT it has been associated with, and whether it has ever been listed for sale. Accepts a single VIN or a comma-separated list via query params. Max 100 VINs per request; results preserve input order and include misses (found: false).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.vins.lookupVins();
  // TODO: Handle 'response' of type VinsResponse
} catch (err) {
  // TODO: Handle 'err' of type Vins.LookupVinsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.vins.lookupVins().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type VinsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>vin?</code> | <code>string</code> | A single VIN to look up (e.g. ?vin=3AKJHHDR3RSUV5213). Case-insensitive. |
| <code>vins?</code> | <code>string</code> | Comma-separated list of VINs (e.g. ?vins=VIN1,VIN2,VIN3). Max 100. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.vins.lookupVins(request)`

- **OnSuccess**: <code>[VinsResponse](src/models/vins-response.ts)</code>
- **OnError**: throws <code>[Vins.LookupVinsError](src/resources/vins.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.vins.lookupVins(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;VinsResponse, Vins.LookupVinsError&gt;</code>, with `result.value` of type <code>[VinsResponse](src/models/vins-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlphaloopsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>lookupVinsBatch(request: Vins.LookupVinsBatchRequest, options?: RequestOptions): ApiPromise&lt;VinsResponse, Vins.LookupVinsBatchError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Batch form of the VIN lookup. Send a JSON array of VINs in the request body. Max 100 VINs per request; results preserve input order and include misses (found: false).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.vins.lookupVinsBatch({ body: { vins: ["some example string"] } });
  // TODO: Handle 'response' of type VinsResponse
} catch (err) {
  // TODO: Handle 'err' of type Vins.LookupVinsBatchError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.vins.lookupVinsBatch({ body: { vins: ["some example string"] } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type VinsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[V1VinsRequest](src/models/v1-vins-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.vins.lookupVinsBatch(request)`

- **OnSuccess**: <code>[VinsResponse](src/models/vins-response.ts)</code>
- **OnError**: throws <code>[Vins.LookupVinsBatchError](src/resources/vins.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.vins.lookupVinsBatch(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;VinsResponse, Vins.LookupVinsBatchError&gt;</code>, with `result.value` of type <code>[VinsResponse](src/models/vins-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlphaloopsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>


<!-- Generated file — do not edit; regenerated with the SDK. -->

# Contacts — operations

Accessor: `client.contacts` · Source: `src/resources/contacts.ts` · 2 operations · Request and error types: namespace `Contacts`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `alphaloops`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### enrichContact

- **Signature**: `enrichContact(request: Contacts.EnrichContactRequest, options?: RequestOptions): ApiPromise<EnrichedContact, Contacts.EnrichContactError>`
- **Wire**: `GET /v1/contacts/{contact_id}/enrich`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EnrichedContact`
- **Error**: `AlphaloopsError` with `kind: "api"`, an instance of `Contacts.EnrichContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [402] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.EnrichContactRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `contactId` | `path` | `contact_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `EnrichedContact` | `enrichedContactSchema` | `src/models/enriched-contact.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### searchContacts

- **Signature**: `searchContacts(request?: Contacts.SearchContactsRequest, options?: RequestOptions): ApiPromise<ContactSearchResponse, Contacts.SearchContactsError>`
- **Wire**: `GET /v1/contacts/search`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ContactSearchResponse`
- **Error**: `AlphaloopsError` with `kind: "api"`, an instance of `Contacts.SearchContactsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.SearchContactsRequest` (6):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `dotNumber` | `query` | `dot_number` | `string` | no | — |
| `companyName` | `query` | `company_name` | `string` | no | — |
| `jobTitle` | `query` | `job_title` | `string` | no | — |
| `jobTitleLevels` | `query` | `job_title_levels` | `JobTitleLevels` | no | — |
| `page` | `query` | — | `number` | no | `1` |
| `limit` | `query` | — | `number` | no | `25` |

| Type | Schema value | Source |
| --- | --- | --- |
| `JobTitleLevels` | `jobTitleLevelsSchema` | `src/models/job-title-levels.ts` |
| `ContactSearchResponse` | `contactSearchResponseSchema` | `src/models/contact-search-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |


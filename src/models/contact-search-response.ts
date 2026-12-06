import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactSchema, type Contact } from "./contact.js";
import { paginationSchema, type Pagination } from "./pagination.js";

export type ContactSearchResponse = {
  dotNumber?: string;
  totalContacts?: number;
  contacts?: Contact[];
  pagination?: Pagination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactSearchResponseSchema: Schema<ContactSearchResponse> = s.object<ContactSearchResponse>(
  {
    dotNumber: s.optional(s.string()),
    totalContacts: s.optional(s.int()),
    contacts: s.optional(s.array(s.lazy(() => contactSchema))),
    pagination: s.optional(s.lazy(() => paginationSchema)),
    _keysMap: {
      dotNumber: "dot_number",
      totalContacts: "total_contacts",
    },
  },
  { additionalProperties: s.json() },
);

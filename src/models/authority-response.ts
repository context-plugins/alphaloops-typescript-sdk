import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authorityRecordSchema, type AuthorityRecord } from "./authority-record.js";

export type AuthorityResponse = {
  dotNumber?: string;
  totalRecords?: number;
  limit?: number;
  offset?: number;
  authorityHistory?: AuthorityRecord[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authorityResponseSchema: Schema<AuthorityResponse> = s.object<AuthorityResponse>(
  {
    dotNumber: s.optional(s.string()),
    totalRecords: s.optional(s.int()),
    limit: s.optional(s.int()),
    offset: s.optional(s.int()),
    authorityHistory: s.optional(s.array(s.lazy(() => authorityRecordSchema))),
    _keysMap: {
      dotNumber: "dot_number",
      totalRecords: "total_records",
      authorityHistory: "authority_history",
    },
  },
  { additionalProperties: s.json() },
);

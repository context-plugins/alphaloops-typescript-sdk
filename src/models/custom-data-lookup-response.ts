import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customDataRecordSchema, type CustomDataRecord } from "./custom-data-record.js";

export type CustomDataLookupResponse = {
  /** After deduplication */
  requestedCount?: number;
  foundCount?: number;
  records?: CustomDataRecord[];
  /** Requested DOTs with no record, echoed as requested */
  missingDotNumbers?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customDataLookupResponseSchema: Schema<CustomDataLookupResponse> =
  s.object<CustomDataLookupResponse>(
    {
      requestedCount: s.optional(s.int()),
      foundCount: s.optional(s.int()),
      records: s.optional(s.array(s.lazy(() => customDataRecordSchema))),
      missingDotNumbers: s.optional(s.array(s.string())),
      _keysMap: {
        requestedCount: "requested_count",
        foundCount: "found_count",
        missingDotNumbers: "missing_dot_numbers",
      },
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V1ContactsSearchResponse = {
  status?: string;
  dotNumber?: string;
  message?: string;
  retryAfter?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1ContactsSearchResponseSchema: Schema<V1ContactsSearchResponse> =
  s.object<V1ContactsSearchResponse>(
    {
      status: s.optional(s.string()),
      dotNumber: s.optional(s.string()),
      message: s.optional(s.string()),
      retryAfter: s.optional(s.int()),
      _keysMap: {
        dotNumber: "dot_number",
        retryAfter: "retry_after",
      },
    },
    { additionalProperties: s.json() },
  );

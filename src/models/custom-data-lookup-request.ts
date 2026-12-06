import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomDataLookupRequest = {
  /** 1-500 DOT numbers; numbers are coerced to strings */
  dotNumbers: string[];
  /** Optional projection: subset of the account’s field keys. Unknown keys return 400. */
  fields?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const customDataLookupRequestProperties: s.Shape<CustomDataLookupRequest> = {
  dotNumbers: s.array(s.string()),
  fields: s.optional(s.array(s.string())),
  _keysMap: {
    dotNumbers: "dot_numbers",
  },
};

export const customDataLookupRequestInternalSchema: Schema<CustomDataLookupRequest> =
  s.object<CustomDataLookupRequest>(customDataLookupRequestProperties, { additionalProperties: s.json() });

export const customDataLookupRequestSchema: Schema<CustomDataLookupRequest> = s.lazySchema(() =>
  s.object<CustomDataLookupRequest>(
    {
      ...customDataLookupRequestProperties,
      dotNumbers: s.array(s.string().check(s.pattern("^\\d{1,8}$"))).check(s.minLength(1), s.maxLength(500)),
    },
    { additionalProperties: s.json() },
  ),
);

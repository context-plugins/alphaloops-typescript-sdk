import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PhysicalAddress = {
  street?: string | null;
  city?: string | null;
  state?: string | null;
  zip?: string | null;
  country?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const physicalAddressSchema: Schema<PhysicalAddress> = s.object<PhysicalAddress>(
  {
    street: s.optionalNullable(s.string()),
    city: s.optionalNullable(s.string()),
    state: s.optionalNullable(s.string()),
    zip: s.optionalNullable(s.string()),
    country: s.optionalNullable(s.string()),
  },
  { additionalProperties: s.json() },
);

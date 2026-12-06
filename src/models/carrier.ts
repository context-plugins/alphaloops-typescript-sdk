import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Carrier = {
  legalName?: string | null;
  dbaName?: string | null;
  state?: string | null;
  city?: string | null;
  phone?: string | null;
  email?: string | null;
  officers?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const carrierSchema: Schema<Carrier> = s.object<Carrier>(
  {
    legalName: s.optionalNullable(s.string()),
    dbaName: s.optionalNullable(s.string()),
    state: s.optionalNullable(s.string()),
    city: s.optionalNullable(s.string()),
    phone: s.optionalNullable(s.string()),
    email: s.optionalNullable(s.string()),
    officers: s.optional(s.array(s.string())),
    _keysMap: {
      legalName: "legal_name",
      dbaName: "dba_name",
    },
  },
  { additionalProperties: s.json() },
);

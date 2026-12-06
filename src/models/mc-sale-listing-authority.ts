import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Authority details extracted from the post text — the SELLER’S CLAIMS, not FMCSA records;
 * cross-check against /authority.
 */
export type McSaleListingAuthority = {
  type?: string | null;
  status?: string | null;
  state?: string | null;
  mcNumber?: string | null;
  dotNumber?: string | null;
  grantedDate?: string | null;
  /** one of exact | month | year | age — "age" dates are back-computed and ±1 year */
  grantedDatePrecision?: string | null;
  reinstatedDate?: string | null;
  einDisclosed?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mcSaleListingAuthoritySchema: Schema<McSaleListingAuthority> = s.object<McSaleListingAuthority>(
  {
    type: s.optionalNullable(s.string()),
    status: s.optionalNullable(s.string()),
    state: s.optionalNullable(s.string()),
    mcNumber: s.optionalNullable(s.string()),
    dotNumber: s.optionalNullable(s.string()),
    grantedDate: s.optionalNullable(s.string()),
    grantedDatePrecision: s.optionalNullable(s.string()),
    reinstatedDate: s.optionalNullable(s.string()),
    einDisclosed: s.optional(s.boolean()),
    _keysMap: {
      mcNumber: "mc_number",
      dotNumber: "dot_number",
      grantedDate: "granted_date",
      grantedDatePrecision: "granted_date_precision",
      reinstatedDate: "reinstated_date",
      einDisclosed: "ein_disclosed",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * What the seller says is included. Booleans are tri-state: null means the post didn’t mention it.
 */
export type McSaleListingAssets = {
  highwaySetup?: boolean | null;
  /** Live | Suspended | Not Applicable | null */
  amazonStatus?: string | null;
  bankName?: string | null;
  factoringName?: string | null;
  insurer?: string | null;
  insuranceLimitK?: number | null;
  fleetSize?: number | null;
  emailIncluded?: boolean | null;
  phoneIncluded?: boolean | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mcSaleListingAssetsSchema: Schema<McSaleListingAssets> = s.object<McSaleListingAssets>(
  {
    highwaySetup: s.optionalNullable(s.boolean()),
    amazonStatus: s.optionalNullable(s.string()),
    bankName: s.optionalNullable(s.string()),
    factoringName: s.optionalNullable(s.string()),
    insurer: s.optionalNullable(s.string()),
    insuranceLimitK: s.optionalNullable(s.float64()),
    fleetSize: s.optionalNullable(s.int()),
    emailIncluded: s.optionalNullable(s.boolean()),
    phoneIncluded: s.optionalNullable(s.boolean()),
    _keysMap: {
      highwaySetup: "highway_setup",
      amazonStatus: "amazon_status",
      bankName: "bank_name",
      factoringName: "factoring_name",
      insuranceLimitK: "insurance_limit_k",
      fleetSize: "fleet_size",
      emailIncluded: "email_included",
      phoneIncluded: "phone_included",
    },
  },
  { additionalProperties: s.json() },
);

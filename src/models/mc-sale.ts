import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { carrierSchema, type Carrier } from "./carrier.js";
import { mcSaleListingSchema, type McSaleListing } from "./mc-sale-listing.js";
import { summarySchema, type Summary } from "./summary.js";

export type McSale = {
  mcNumbers?: string[];
  carrier?: Carrier;
  summary?: Summary;
  listings?: McSaleListing[];
  firstSeen?: Date | null;
  lastSeen?: Date | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mcSaleSchema: Schema<McSale> = s.object<McSale>(
  {
    mcNumbers: s.optional(s.array(s.string())),
    carrier: s.optional(s.lazy(() => carrierSchema)),
    summary: s.optional(s.lazy(() => summarySchema)),
    listings: s.optional(s.array(s.lazy(() => mcSaleListingSchema))),
    firstSeen: s.optionalNullable(s.dateTime()),
    lastSeen: s.optionalNullable(s.dateTime()),
    _keysMap: {
      mcNumbers: "mc_numbers",
      firstSeen: "first_seen",
      lastSeen: "last_seen",
    },
  },
  { additionalProperties: s.json() },
);

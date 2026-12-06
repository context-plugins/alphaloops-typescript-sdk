import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { carrierSchema, type Carrier } from "./carrier.js";
import { mcSaleListingSchema, type McSaleListing } from "./mc-sale-listing.js";
import {
  summaryAlphaLoopsFmcsaCarrierDataMcSalesApiSchema,
  type SummaryAlphaLoopsFmcsaCarrierDataMcSalesApi,
} from "./summary-alpha-loops-fmcsa-carrier-data-mc-sales-api.js";

/** One carrier-resolved authority-for-sale record (one row per DOT). */
export type McSaleRecord = {
  dotNumber?: number;
  mcNumbers?: string[];
  carrier?: Carrier;
  summary?: SummaryAlphaLoopsFmcsaCarrierDataMcSalesApi;
  listings?: McSaleListing[];
  firstSeen?: string | null;
  lastSeen?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mcSaleRecordSchema: Schema<McSaleRecord> = s.object<McSaleRecord>(
  {
    dotNumber: s.optional(s.int()),
    mcNumbers: s.optional(s.array(s.string())),
    carrier: s.optional(s.lazy(() => carrierSchema)),
    summary: s.optional(s.lazy(() => summaryAlphaLoopsFmcsaCarrierDataMcSalesApiSchema)),
    listings: s.optional(s.array(s.lazy(() => mcSaleListingSchema))),
    firstSeen: s.optionalNullable(s.string()),
    lastSeen: s.optionalNullable(s.string()),
    _keysMap: {
      dotNumber: "dot_number",
      mcNumbers: "mc_numbers",
      firstSeen: "first_seen",
      lastSeen: "last_seen",
    },
  },
  { additionalProperties: s.json() },
);

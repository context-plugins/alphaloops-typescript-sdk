import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { forSaleSchema, type ForSale } from "./for-sale.js";
import { mostRecentSchema, type MostRecent } from "./most-recent.js";

export type VinResult = {
  vin?: string;
  found?: boolean;
  inspectionCount?: number;
  mostRecent?: MostRecent | null;
  dotsAssociated?: string[];
  inspections?: Record<string, unknown>[];
  forSale?: ForSale;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vinResultSchema: Schema<VinResult> = s.object<VinResult>(
  {
    vin: s.optional(s.string()),
    found: s.optional(s.boolean()),
    inspectionCount: s.optional(s.int()),
    mostRecent: s.optionalNullable(s.lazy(() => mostRecentSchema)),
    dotsAssociated: s.optional(s.array(s.string())),
    inspections: s.optional(s.array(s.record(s.string(), s.unknown()))),
    forSale: s.optional(s.lazy(() => forSaleSchema)),
    _keysMap: {
      inspectionCount: "inspection_count",
      mostRecent: "most_recent",
      dotsAssociated: "dots_associated",
      forSale: "for_sale",
    },
  },
  { additionalProperties: s.json() },
);

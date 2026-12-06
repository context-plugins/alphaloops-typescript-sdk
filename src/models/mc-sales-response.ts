import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mcSaleSchema, type McSale } from "./mc-sale.js";

export type McSalesResponse = {
  dotNumber?: number;
  found?: boolean;
  mcSale?: McSale | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mcSalesResponseSchema: Schema<McSalesResponse> = s.object<McSalesResponse>(
  {
    dotNumber: s.optional(s.int()),
    found: s.optional(s.boolean()),
    mcSale: s.optionalNullable(s.lazy(() => mcSaleSchema)),
    _keysMap: {
      dotNumber: "dot_number",
      mcSale: "mc_sale",
    },
  },
  { additionalProperties: s.json() },
);

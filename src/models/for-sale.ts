import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ForSale = {
  listed?: boolean;
  asTruck?: Record<string, unknown> | null;
  asTrailer?: Record<string, unknown> | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const forSaleSchema: Schema<ForSale> = s.object<ForSale>(
  {
    listed: s.optional(s.boolean()),
    asTruck: s.optionalNullable(s.record(s.string(), s.unknown())),
    asTrailer: s.optionalNullable(s.record(s.string(), s.unknown())),
    _keysMap: {
      asTruck: "as_truck",
      asTrailer: "as_trailer",
    },
  },
  { additionalProperties: s.json() },
);

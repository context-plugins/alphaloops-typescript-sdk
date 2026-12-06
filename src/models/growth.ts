import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Growth = {
  trucksAdded24M?: number | null;
  driversAdded24M?: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const growthSchema: Schema<Growth> = s.object<Growth>(
  {
    trucksAdded24M: s.optionalNullable(s.int()),
    driversAdded24M: s.optionalNullable(s.int()),
    _keysMap: {
      trucksAdded24M: "trucks_added_24m",
      driversAdded24M: "drivers_added_24m",
    },
  },
  { additionalProperties: s.json() },
);

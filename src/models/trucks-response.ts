import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { truckSchema, type Truck } from "./truck.js";

export type TrucksResponse = {
  dotNumber?: string;
  totalTrucks?: number;
  trucks?: Truck[];
  limit?: number;
  offset?: number;
  totalResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trucksResponseSchema: Schema<TrucksResponse> = s.object<TrucksResponse>(
  {
    dotNumber: s.optional(s.string()),
    totalTrucks: s.optional(s.int()),
    trucks: s.optional(s.array(s.lazy(() => truckSchema))),
    limit: s.optional(s.int()),
    offset: s.optional(s.int()),
    totalResults: s.optional(s.int()),
    _keysMap: {
      dotNumber: "dot_number",
      totalTrucks: "total_trucks",
      totalResults: "total_results",
    },
  },
  { additionalProperties: s.json() },
);

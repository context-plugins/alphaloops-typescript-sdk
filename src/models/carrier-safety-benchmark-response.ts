import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CarrierSafetyBenchmarkResponse = {
  name?: string | null;
  /**
   * The carrier’s axis values (region, carrier_type, fleet_size, radius, equipment, cab, mileage)
   */
  profile?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const carrierSafetyBenchmarkResponseSchema: Schema<CarrierSafetyBenchmarkResponse> =
  s.object<CarrierSafetyBenchmarkResponse>(
    {
      name: s.optionalNullable(s.string()),
      profile: s.optional(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Truck = {
  vin?: string;
  dotNumber?: string;
  cabType?: string;
  make?: string;
  model?: string;
  modelYear?: number;
  engineManufacturer?: string;
  engineModel?: string;
  engineDisplacement?: string;
  engineType?: string;
  engineCylinders?: number;
  licensePlate?: string;
  manufacturedBy?: string;
  manufacturedIn?: string;
  grossWeight?: number;
  bodyType?: string;
  brakeSystemType?: string;
  plantCity?: string;
  plantState?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const truckSchema: Schema<Truck> = s.object<Truck>(
  {
    vin: s.optional(s.string()),
    dotNumber: s.optional(s.string()),
    cabType: s.optional(s.string()),
    make: s.optional(s.string()),
    model: s.optional(s.string()),
    modelYear: s.optional(s.int()),
    engineManufacturer: s.optional(s.string()),
    engineModel: s.optional(s.string()),
    engineDisplacement: s.optional(s.string()),
    engineType: s.optional(s.string()),
    engineCylinders: s.optional(s.int()),
    licensePlate: s.optional(s.string()),
    manufacturedBy: s.optional(s.string()),
    manufacturedIn: s.optional(s.string()),
    grossWeight: s.optional(s.int()),
    bodyType: s.optional(s.string()),
    brakeSystemType: s.optional(s.string()),
    plantCity: s.optional(s.string()),
    plantState: s.optional(s.string()),
    _keysMap: {
      dotNumber: "dot_number",
      cabType: "cab_type",
      modelYear: "model_year",
      engineManufacturer: "engine_manufacturer",
      engineModel: "engine_model",
      engineDisplacement: "engine_displacement",
      engineType: "engine_type",
      engineCylinders: "engine_cylinders",
      licensePlate: "license_plate",
      manufacturedBy: "manufactured_by",
      manufacturedIn: "manufactured_in",
      grossWeight: "gross_weight",
      bodyType: "body_type",
      brakeSystemType: "brake_system_type",
      plantCity: "plant_city",
      plantState: "plant_state",
    },
  },
  { additionalProperties: s.json() },
);

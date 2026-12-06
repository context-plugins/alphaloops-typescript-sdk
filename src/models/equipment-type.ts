import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EquipmentType = {
  Truck: "truck",
  Trailer: "trailer",
} as const;
export type EquipmentType = (typeof EquipmentType)[keyof typeof EquipmentType] | (string & {});

export const equipmentTypeSchema: EnumSchema<EquipmentType> = s.enumOf<EquipmentType>(EquipmentType);

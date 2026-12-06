import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Orientation of the RAW value */
export const Direction = {
  LowerIsBetter: "lower_is_better",
  HigherIsBetter: "higher_is_better",
} as const;
export type Direction = (typeof Direction)[keyof typeof Direction] | (string & {});

export const directionSchema: EnumSchema<Direction> = s.enumOf<Direction>(Direction);

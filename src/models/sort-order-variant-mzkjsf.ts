import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SortOrderVariantMzkjsf = {
  Asc: "asc",
  Desc: "desc",
} as const;
export type SortOrderVariantMzkjsf =
  | (typeof SortOrderVariantMzkjsf)[keyof typeof SortOrderVariantMzkjsf]
  | (string & {});

export const sortOrderVariantMzkjsfSchema: EnumSchema<SortOrderVariantMzkjsf> =
  s.enumOf<SortOrderVariantMzkjsf>(SortOrderVariantMzkjsf);

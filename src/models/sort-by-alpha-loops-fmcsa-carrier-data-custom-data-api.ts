import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SortByAlphaLoopsFmcsaCarrierDataCustomDataApi = {
  UpdatedAt: "updated_at",
  DotNumber: "dot_number",
} as const;
export type SortByAlphaLoopsFmcsaCarrierDataCustomDataApi =
  | (typeof SortByAlphaLoopsFmcsaCarrierDataCustomDataApi)[keyof typeof SortByAlphaLoopsFmcsaCarrierDataCustomDataApi]
  | (string & {});

export const sortByAlphaLoopsFmcsaCarrierDataCustomDataApiSchema: EnumSchema<SortByAlphaLoopsFmcsaCarrierDataCustomDataApi> =
  s.enumOf<SortByAlphaLoopsFmcsaCarrierDataCustomDataApi>(SortByAlphaLoopsFmcsaCarrierDataCustomDataApi);

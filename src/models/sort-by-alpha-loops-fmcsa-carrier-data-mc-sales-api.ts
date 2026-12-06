import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SortByAlphaLoopsFmcsaCarrierDataMcSalesApi = {
  UpdatedAt: "updated_at",
  CreatedAt: "created_at",
  MaxConfidence: "max_confidence",
  OccurrenceCount: "occurrence_count",
} as const;
export type SortByAlphaLoopsFmcsaCarrierDataMcSalesApi =
  | (typeof SortByAlphaLoopsFmcsaCarrierDataMcSalesApi)[keyof typeof SortByAlphaLoopsFmcsaCarrierDataMcSalesApi]
  | (string & {});

export const sortByAlphaLoopsFmcsaCarrierDataMcSalesApiSchema: EnumSchema<SortByAlphaLoopsFmcsaCarrierDataMcSalesApi> =
  s.enumOf<SortByAlphaLoopsFmcsaCarrierDataMcSalesApi>(SortByAlphaLoopsFmcsaCarrierDataMcSalesApi);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * precomputed = the pipeline’s own number (canonical lenses, matches the grade); interpolated =
 * placed inside the lens’s quantile distribution
 */
export const PercentileSource = {
  Precomputed: "precomputed",
  Interpolated: "interpolated",
} as const;
export type PercentileSource = (typeof PercentileSource)[keyof typeof PercentileSource] | (string & {});

export const percentileSourceSchema: EnumSchema<PercentileSource> =
  s.enumOf<PercentileSource>(PercentileSource);

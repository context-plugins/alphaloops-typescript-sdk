import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Derived severity for a single signal category. */
export const RiskSignalLevel = {
  High: "high",
  Medium: "medium",
  Clear: "clear",
  Unknown: "unknown",
} as const;
export type RiskSignalLevel = (typeof RiskSignalLevel)[keyof typeof RiskSignalLevel] | (string & {});

export const riskSignalLevelSchema: EnumSchema<RiskSignalLevel> = s.enumOf<RiskSignalLevel>(RiskSignalLevel);

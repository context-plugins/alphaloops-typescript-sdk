import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SeverityFatal = {
  Fatal: "FATAL",
  Injury: "INJURY",
  Tow: "TOW",
  PropertyDamage: "PROPERTY_DAMAGE",
} as const;
export type SeverityFatal = (typeof SeverityFatal)[keyof typeof SeverityFatal] | (string & {});

export const severityFatalSchema: EnumSchema<SeverityFatal> = s.enumOf<SeverityFatal>(SeverityFatal);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const JobTitleLevels = {
  Vp: "vp",
  Director: "director",
  Manager: "manager",
  CSuite: "c_suite",
} as const;
export type JobTitleLevels = (typeof JobTitleLevels)[keyof typeof JobTitleLevels] | (string & {});

export const jobTitleLevelsSchema: EnumSchema<JobTitleLevels> = s.enumOf<JobTitleLevels>(JobTitleLevels);

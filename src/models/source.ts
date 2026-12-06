import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Source = {
  FacebookGroup: "facebook_group",
  FacebookPage: "facebook_page",
  Telegram: "telegram",
  Mcxchange: "mcxchange",
  Bizbuysell: "bizbuysell",
} as const;
export type Source = (typeof Source)[keyof typeof Source] | (string & {});

export const sourceSchema: EnumSchema<Source> = s.enumOf<Source>(Source);

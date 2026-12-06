import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SortBy = {
  EffectiveDate: "effective_date",
  InsuranceTypeCode: "insurance_type_code",
  BipdMaximumDollarLimit: "bipd_maximum_dollar_limit",
  InsuranceCompanyName: "insurance_company_name",
} as const;
export type SortBy = (typeof SortBy)[keyof typeof SortBy] | (string & {});

export const sortBySchema: EnumSchema<SortBy> = s.enumOf<SortBy>(SortBy);

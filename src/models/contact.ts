import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Contact = {
  id?: string;
  fullName?: string;
  firstName?: string;
  lastName?: string;
  sex?: string;
  jobTitle?: string;
  jobTitleRole?: string;
  jobTitleLevels?: string[];
  jobCompanyName?: string;
  jobCompanyWebsite?: string;
  jobCompanySize?: string;
  jobCompanyIndustry?: string;
  jobStartDate?: string;
  industry?: string;
  linkedinUrl?: string;
  facebookUrl?: string | null;
  locationName?: string;
  locationRegion?: string;
  locationCountry?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactSchema: Schema<Contact> = s.object<Contact>(
  {
    id: s.optional(s.string()),
    fullName: s.optional(s.string()),
    firstName: s.optional(s.string()),
    lastName: s.optional(s.string()),
    sex: s.optional(s.string()),
    jobTitle: s.optional(s.string()),
    jobTitleRole: s.optional(s.string()),
    jobTitleLevels: s.optional(s.array(s.string())),
    jobCompanyName: s.optional(s.string()),
    jobCompanyWebsite: s.optional(s.string()),
    jobCompanySize: s.optional(s.string()),
    jobCompanyIndustry: s.optional(s.string()),
    jobStartDate: s.optional(s.string()),
    industry: s.optional(s.string()),
    linkedinUrl: s.optional(s.string()),
    facebookUrl: s.optionalNullable(s.string()),
    locationName: s.optional(s.string()),
    locationRegion: s.optional(s.string()),
    locationCountry: s.optional(s.string()),
    _keysMap: {
      fullName: "full_name",
      firstName: "first_name",
      lastName: "last_name",
      jobTitle: "job_title",
      jobTitleRole: "job_title_role",
      jobTitleLevels: "job_title_levels",
      jobCompanyName: "job_company_name",
      jobCompanyWebsite: "job_company_website",
      jobCompanySize: "job_company_size",
      jobCompanyIndustry: "job_company_industry",
      jobStartDate: "job_start_date",
      linkedinUrl: "linkedin_url",
      facebookUrl: "facebook_url",
      locationName: "location_name",
      locationRegion: "location_region",
      locationCountry: "location_country",
    },
  },
  { additionalProperties: s.json() },
);

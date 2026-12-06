import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { creditsSchema, type Credits } from "./credits.js";
import { educationSchema, type Education } from "./education.js";
import { profileSchema, type Profile } from "./profile.js";
import { workExperienceSchema, type WorkExperience } from "./work-experience.js";

/**
 * Enriched contact profile with verified emails, phone numbers, work history, education, and social
 * profiles. Consumes 1 enrichment credit per new lookup.
 */
export type EnrichedContact = {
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
  workEmail?: string | null;
  personalEmails?: string[];
  mobilePhone?: string | null;
  phoneNumbers?: string[];
  linkedinUrl?: string;
  facebookUrl?: string | null;
  locationName?: string;
  locationLocality?: string;
  locationRegion?: string;
  locationCountry?: string;
  /** Lat,lng coordinates */
  locationGeo?: string;
  skills?: string[];
  experience?: WorkExperience[];
  education?: Education[];
  profiles?: Profile[];
  credits?: Credits;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const enrichedContactProperties: s.Shape<EnrichedContact> = {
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
  workEmail: s.optionalNullable(s.string()),
  personalEmails: s.optional(s.array(s.string())),
  mobilePhone: s.optionalNullable(s.string()),
  phoneNumbers: s.optional(s.array(s.string())),
  linkedinUrl: s.optional(s.string()),
  facebookUrl: s.optionalNullable(s.string()),
  locationName: s.optional(s.string()),
  locationLocality: s.optional(s.string()),
  locationRegion: s.optional(s.string()),
  locationCountry: s.optional(s.string()),
  locationGeo: s.optional(s.string()),
  skills: s.optional(s.array(s.string())),
  experience: s.optional(s.array(s.lazy(() => workExperienceSchema))),
  education: s.optional(s.array(s.lazy(() => educationSchema))),
  profiles: s.optional(s.array(s.lazy(() => profileSchema))),
  credits: s.optional(s.lazy(() => creditsSchema)),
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
    workEmail: "work_email",
    personalEmails: "personal_emails",
    mobilePhone: "mobile_phone",
    phoneNumbers: "phone_numbers",
    linkedinUrl: "linkedin_url",
    facebookUrl: "facebook_url",
    locationName: "location_name",
    locationLocality: "location_locality",
    locationRegion: "location_region",
    locationCountry: "location_country",
    locationGeo: "location_geo",
  },
};

export const enrichedContactInternalSchema: Schema<EnrichedContact> = s.object<EnrichedContact>(
  enrichedContactProperties,
  { additionalProperties: s.json() },
);

export const enrichedContactSchema: Schema<EnrichedContact> = s.lazySchema(() =>
  s.object<EnrichedContact>(
    {
      ...enrichedContactProperties,
      workEmail: s.optionalNullable(s.string().check(s.email())),
      personalEmails: s.optional(s.array(s.string().check(s.email()))),
    },
    { additionalProperties: s.json() },
  ),
);

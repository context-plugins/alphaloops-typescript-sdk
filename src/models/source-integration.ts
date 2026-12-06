import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Present when enabled */
export const SourceIntegration = {
  Salesforce: "salesforce",
  Hubspot: "hubspot",
} as const;
export type SourceIntegration = (typeof SourceIntegration)[keyof typeof SourceIntegration] | (string & {});

export const sourceIntegrationSchema: EnumSchema<SourceIntegration> =
  s.enumOf<SourceIntegration>(SourceIntegration);

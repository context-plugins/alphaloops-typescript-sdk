import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bipdSchema, type Bipd } from "./bipd.js";
import { formSchema, type Form } from "./form.js";
import { insuranceTypeSchema, type InsuranceType } from "./insurance-type.js";

export type InsurancePolicy = {
  id?: number;
  docketNumber?: string;
  dotNumber?: string;
  mcNumber?: number | null;
  insuranceType?: InsuranceType;
  bipd?: Bipd;
  policyNumber?: string | null;
  effectiveDate?: string;
  form?: Form;
  insuranceCompanyName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const insurancePolicySchema: Schema<InsurancePolicy> = s.object<InsurancePolicy>(
  {
    id: s.optional(s.int()),
    docketNumber: s.optional(s.string()),
    dotNumber: s.optional(s.string()),
    mcNumber: s.optionalNullable(s.int()),
    insuranceType: s.optional(s.lazy(() => insuranceTypeSchema)),
    bipd: s.optional(s.lazy(() => bipdSchema)),
    policyNumber: s.optionalNullable(s.string()),
    effectiveDate: s.optional(s.dateOnly()),
    form: s.optional(s.lazy(() => formSchema)),
    insuranceCompanyName: s.optional(s.string()),
    _keysMap: {
      docketNumber: "docket_number",
      dotNumber: "dot_number",
      mcNumber: "mc_number",
      insuranceType: "insurance_type",
      policyNumber: "policy_number",
      effectiveDate: "effective_date",
      insuranceCompanyName: "insurance_company_name",
    },
  },
  { additionalProperties: s.json() },
);

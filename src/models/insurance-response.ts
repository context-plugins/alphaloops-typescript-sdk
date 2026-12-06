import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { insurancePolicySchema, type InsurancePolicy } from "./insurance-policy.js";
import { paginationSchema, type Pagination } from "./pagination.js";

export type InsuranceResponse = {
  dotNumber?: string;
  mcNumber?: number;
  totalPolicies?: number;
  insurance?: InsurancePolicy[];
  pagination?: Pagination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const insuranceResponseSchema: Schema<InsuranceResponse> = s.object<InsuranceResponse>(
  {
    dotNumber: s.optional(s.string()),
    mcNumber: s.optional(s.int()),
    totalPolicies: s.optional(s.int()),
    insurance: s.optional(s.array(s.lazy(() => insurancePolicySchema))),
    pagination: s.optional(s.lazy(() => paginationSchema)),
    _keysMap: {
      dotNumber: "dot_number",
      mcNumber: "mc_number",
      totalPolicies: "total_policies",
    },
  },
  { additionalProperties: s.json() },
);

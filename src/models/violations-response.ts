import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { paginationSchema, type Pagination } from "./pagination.js";
import { violationSchema, type Violation } from "./violation.js";

export type ViolationsResponse = {
  inspectionId?: string;
  totalViolations?: number;
  violations?: Violation[];
  pagination?: Pagination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const violationsResponseSchema: Schema<ViolationsResponse> = s.object<ViolationsResponse>(
  {
    inspectionId: s.optional(s.string()),
    totalViolations: s.optional(s.int()),
    violations: s.optional(s.array(s.lazy(() => violationSchema))),
    pagination: s.optional(s.lazy(() => paginationSchema)),
    _keysMap: {
      inspectionId: "inspection_id",
      totalViolations: "total_violations",
    },
  },
  { additionalProperties: s.json() },
);

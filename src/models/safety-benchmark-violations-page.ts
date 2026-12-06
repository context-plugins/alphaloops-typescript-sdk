import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { paginationSchema, type Pagination } from "./pagination.js";
import { resolvedPeerGroupSchema, type ResolvedPeerGroup } from "./resolved-peer-group.js";
import {
  safetyBenchmarkViolationSchema,
  type SafetyBenchmarkViolation,
} from "./safety-benchmark-violation.js";

export type SafetyBenchmarkViolationsPage = {
  dotNumber?: number;
  asOf?: string | null;
  /** The peer frame the comparison was placed in. */
  peerGroup?: ResolvedPeerGroup;
  violations?: SafetyBenchmarkViolation[];
  pagination?: Pagination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const safetyBenchmarkViolationsPageSchema: Schema<SafetyBenchmarkViolationsPage> =
  s.object<SafetyBenchmarkViolationsPage>(
    {
      dotNumber: s.optional(s.int()),
      asOf: s.optionalNullable(s.dateOnly()),
      peerGroup: s.optional(s.lazy(() => resolvedPeerGroupSchema)),
      violations: s.optional(s.array(s.lazy(() => safetyBenchmarkViolationSchema))),
      pagination: s.optional(s.lazy(() => paginationSchema)),
      _keysMap: {
        dotNumber: "dot_number",
        asOf: "as_of",
        peerGroup: "peer_group",
      },
    },
    { additionalProperties: s.json() },
  );

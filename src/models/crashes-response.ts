import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { crashSchema, type Crash } from "./crash.js";
import { paginationSchema, type Pagination } from "./pagination.js";

export type CrashesResponse = {
  dotNumber?: string;
  totalCrashes?: number;
  crashes?: Crash[];
  pagination?: Pagination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const crashesResponseSchema: Schema<CrashesResponse> = s.object<CrashesResponse>(
  {
    dotNumber: s.optional(s.string()),
    totalCrashes: s.optional(s.int()),
    crashes: s.optional(s.array(s.lazy(() => crashSchema))),
    pagination: s.optional(s.lazy(() => paginationSchema)),
    _keysMap: {
      dotNumber: "dot_number",
      totalCrashes: "total_crashes",
    },
  },
  { additionalProperties: s.json() },
);

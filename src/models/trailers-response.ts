import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trailerSchema, type Trailer } from "./trailer.js";

export type TrailersResponse = {
  dotNumber?: string;
  totalTrailers?: number;
  trailers?: Trailer[];
  limit?: number;
  offset?: number;
  totalResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trailersResponseSchema: Schema<TrailersResponse> = s.object<TrailersResponse>(
  {
    dotNumber: s.optional(s.string()),
    totalTrailers: s.optional(s.int()),
    trailers: s.optional(s.array(s.lazy(() => trailerSchema))),
    limit: s.optional(s.int()),
    offset: s.optional(s.int()),
    totalResults: s.optional(s.int()),
    _keysMap: {
      dotNumber: "dot_number",
      totalTrailers: "total_trailers",
      totalResults: "total_results",
    },
  },
  { additionalProperties: s.json() },
);

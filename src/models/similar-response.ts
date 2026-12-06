import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { similarCarrierSchema, type SimilarCarrier } from "./similar-carrier.js";

export type SimilarResponse = {
  dotNumber?: string;
  similarCarriers?: SimilarCarrier[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const similarResponseSchema: Schema<SimilarResponse> = s.object<SimilarResponse>(
  {
    dotNumber: s.optional(s.string()),
    similarCarriers: s.optional(s.array(s.lazy(() => similarCarrierSchema))),
    _keysMap: {
      dotNumber: "dot_number",
      similarCarriers: "similar_carriers",
    },
  },
  { additionalProperties: s.json() },
);

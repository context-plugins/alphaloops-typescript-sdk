import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Engagement = {
  likes?: number;
  comments?: number;
  shares?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const engagementSchema: Schema<Engagement> = s.object<Engagement>(
  {
    likes: s.optional(s.int()),
    comments: s.optional(s.int()),
    shares: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);

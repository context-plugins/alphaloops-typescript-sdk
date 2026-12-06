import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectionNode = {
  /** DOT number */
  id?: string;
  label?: string;
  state?: string | null;
  city?: string | null;
  /** True for the queried carrier */
  isFocal?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionNodeSchema: Schema<ConnectionNode> = s.object<ConnectionNode>(
  {
    id: s.optional(s.string()),
    label: s.optional(s.string()),
    state: s.optionalNullable(s.string()),
    city: s.optionalNullable(s.string()),
    isFocal: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);

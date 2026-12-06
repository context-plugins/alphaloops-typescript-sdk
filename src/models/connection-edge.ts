import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectionEdge = {
  source?: string;
  target?: string;
  /**
   * shared_officer, shared_address, shared_phone, shared_email, shared_truck, shared_trailer,
   * shared_surname
   */
  connectionType?: string;
  sharedCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionEdgeSchema: Schema<ConnectionEdge> = s.object<ConnectionEdge>(
  {
    source: s.optional(s.string()),
    target: s.optional(s.string()),
    connectionType: s.optional(s.string()),
    sharedCount: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);

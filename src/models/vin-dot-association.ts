import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VinDotAssociation = {
  dotNumber?: string;
  lastSeen?: string;
  inspectionCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vinDotAssociationSchema: Schema<VinDotAssociation> = s.object<VinDotAssociation>(
  {
    dotNumber: s.optional(s.string()),
    lastSeen: s.optional(s.dateOnly()),
    inspectionCount: s.optional(s.int()),
    _keysMap: {
      dotNumber: "dot_number",
      lastSeen: "last_seen",
      inspectionCount: "inspection_count",
    },
  },
  { additionalProperties: s.json() },
);

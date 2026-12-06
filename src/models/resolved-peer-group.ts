import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The peer frame the comparison was placed in. */
export type ResolvedPeerGroup = {
  groupType?: string;
  label?: string;
  /** The carrier’s bucket within the lens; null when unresolvable */
  peerKey?: string | null;
  /** Bucket size */
  n?: number | null;
  /** n >= 384; thin buckets are returned flagged, never hidden */
  reliable?: boolean;
  /**
   * false when the carrier’s profile is missing an axis this lens needs — the fixed grade still
   * returns, only the comparison is omitted
   */
  available?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resolvedPeerGroupSchema: Schema<ResolvedPeerGroup> = s.object<ResolvedPeerGroup>(
  {
    groupType: s.optional(s.string()),
    label: s.optional(s.string()),
    peerKey: s.optionalNullable(s.string()),
    n: s.optionalNullable(s.int()),
    reliable: s.optional(s.boolean()),
    available: s.optional(s.boolean()),
    _keysMap: {
      groupType: "group_type",
      peerKey: "peer_key",
    },
  },
  { additionalProperties: s.json() },
);

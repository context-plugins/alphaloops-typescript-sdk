import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { peerGroupDefSchema, type PeerGroupDef } from "./peer-group-def.js";

export type PeerGroupsResponse = {
  peerGroups?: PeerGroupDef[];
  total?: number;
  /** Bucket size below which a comparison is flagged low_sample (±5% at 95% CI) */
  reliableMinN?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const peerGroupsResponseSchema: Schema<PeerGroupsResponse> = s.object<PeerGroupsResponse>(
  {
    peerGroups: s.optional(s.array(s.lazy(() => peerGroupDefSchema))),
    total: s.optional(s.int()),
    reliableMinN: s.optional(s.int()),
    _keysMap: {
      peerGroups: "peer_groups",
      reliableMinN: "reliable_min_n",
    },
  },
  { additionalProperties: s.json() },
);

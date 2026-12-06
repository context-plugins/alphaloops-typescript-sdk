import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { kindSchema, type Kind } from "./kind.js";

export type PeerGroupDef = {
  /** Value accepted by the peer_group parameter */
  groupType?: string;
  label?: string;
  kind?: Kind;
  axes?: string[];
  /** true for the 5 lenses whose percentiles the pipeline scores directly */
  precomputed?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const peerGroupDefSchema: Schema<PeerGroupDef> = s.object<PeerGroupDef>(
  {
    groupType: s.optional(s.string()),
    label: s.optional(s.string()),
    kind: s.optional(s.lazy(() => kindSchema)),
    axes: s.optional(s.array(s.string())),
    precomputed: s.optional(s.boolean()),
    _keysMap: {
      groupType: "group_type",
    },
  },
  { additionalProperties: s.json() },
);

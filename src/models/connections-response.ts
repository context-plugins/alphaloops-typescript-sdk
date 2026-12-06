import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectionEdgeSchema, type ConnectionEdge } from "./connection-edge.js";
import { connectionNodeSchema, type ConnectionNode } from "./connection-node.js";

export type ConnectionsResponse = {
  dotNumber?: string;
  totalNodes?: number;
  totalEdges?: number;
  nodes?: ConnectionNode[];
  edges?: ConnectionEdge[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionsResponseSchema: Schema<ConnectionsResponse> = s.object<ConnectionsResponse>(
  {
    dotNumber: s.optional(s.string()),
    totalNodes: s.optional(s.int()),
    totalEdges: s.optional(s.int()),
    nodes: s.optional(s.array(s.lazy(() => connectionNodeSchema))),
    edges: s.optional(s.array(s.lazy(() => connectionEdgeSchema))),
    _keysMap: {
      dotNumber: "dot_number",
      totalNodes: "total_nodes",
      totalEdges: "total_edges",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mcSaleRecordSchema, type McSaleRecord } from "./mc-sale-record.js";
import { paginationSchema, type Pagination } from "./pagination.js";

export type McSalesCollectionResponse = {
  totalResults?: number;
  mcSales?: McSaleRecord[];
  pagination?: Pagination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mcSalesCollectionResponseSchema: Schema<McSalesCollectionResponse> =
  s.object<McSalesCollectionResponse>(
    {
      totalResults: s.optional(s.int()),
      mcSales: s.optional(s.array(s.lazy(() => mcSaleRecordSchema))),
      pagination: s.optional(s.lazy(() => paginationSchema)),
      _keysMap: {
        totalResults: "total_results",
        mcSales: "mc_sales",
      },
    },
    { additionalProperties: s.json() },
  );

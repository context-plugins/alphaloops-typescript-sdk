import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customDataFieldSchema, type CustomDataField } from "./custom-data-field.js";
import { sourceIntegrationSchema, type SourceIntegration } from "./source-integration.js";

export type CustomDataFieldsResponse = {
  customDataEnabled: boolean;
  /** Present when enabled */
  sourceIntegration?: SourceIntegration;
  fields: CustomDataField[];
  /** Estimated record count (present when enabled) */
  totalRecords?: number;
  /** Present when not enabled */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customDataFieldsResponseSchema: Schema<CustomDataFieldsResponse> =
  s.object<CustomDataFieldsResponse>(
    {
      customDataEnabled: s.boolean(),
      sourceIntegration: s.optional(s.lazy(() => sourceIntegrationSchema)),
      fields: s.array(s.lazy(() => customDataFieldSchema)),
      totalRecords: s.optional(s.int()),
      message: s.optional(s.string()),
      _keysMap: {
        customDataEnabled: "custom_data_enabled",
        sourceIntegration: "source_integration",
        totalRecords: "total_records",
      },
    },
    { additionalProperties: s.json() },
  );

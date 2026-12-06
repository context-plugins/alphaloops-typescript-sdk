import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customDataFieldSchema, type CustomDataField } from "./custom-data-field.js";

export type CustomDataCarrierResponse = {
  /** Echoes the requested value */
  dotNumber: string;
  found: boolean;
  /** null when found is false */
  customData?: Record<string, unknown> | null;
  updatedAt?: Date | null;
  fields: CustomDataField[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customDataCarrierResponseSchema: Schema<CustomDataCarrierResponse> =
  s.object<CustomDataCarrierResponse>(
    {
      dotNumber: s.string(),
      found: s.boolean(),
      customData: s.optionalNullable(s.record(s.string(), s.unknown())),
      updatedAt: s.optionalNullable(s.dateTime()),
      fields: s.array(s.lazy(() => customDataFieldSchema)),
      _keysMap: {
        dotNumber: "dot_number",
        customData: "custom_data",
        updatedAt: "updated_at",
      },
    },
    { additionalProperties: s.json() },
  );

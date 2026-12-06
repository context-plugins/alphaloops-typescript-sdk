import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Descriptor for one account-specific custom data field. */
export type CustomDataField = {
  /** Key used inside custom_data objects and in POST /v1/custom-data/lookup field projections */
  fieldKey?: string;
  displayName?: string | null;
  /** e.g. number, boolean, text — from the account’s CRM configuration */
  dataType?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customDataFieldSchema: Schema<CustomDataField> = s.object<CustomDataField>(
  {
    fieldKey: s.optional(s.string()),
    displayName: s.optionalNullable(s.string()),
    dataType: s.optionalNullable(s.string()),
    _keysMap: {
      fieldKey: "field_key",
      displayName: "display_name",
      dataType: "data_type",
    },
  },
  { additionalProperties: s.json() },
);

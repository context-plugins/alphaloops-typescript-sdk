import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** One custom-data record. Fields appear only inside custom_data, never at the top level. */
export type CustomDataRecord = {
  /** Echoes the requested DOT number */
  dotNumber?: string;
  /** Only the account’s enabled fields, keyed by field_key. Missing values are null. */
  customData?: Record<string, unknown>;
  /** When the record was last loaded into AlphaLoops (not real-time CRM state) */
  updatedAt?: Date | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customDataRecordSchema: Schema<CustomDataRecord> = s.object<CustomDataRecord>(
  {
    dotNumber: s.optional(s.string()),
    customData: s.optional(s.record(s.string(), s.unknown())),
    updatedAt: s.optionalNullable(s.dateTime()),
    _keysMap: {
      dotNumber: "dot_number",
      customData: "custom_data",
      updatedAt: "updated_at",
    },
  },
  { additionalProperties: s.json() },
);

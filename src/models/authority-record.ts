import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AuthorityRecord = {
  docketNumber?: string;
  subNumber?: string;
  authorityType?: string;
  originalAction?: string;
  originalServedDate?: string;
  dispositionAction?: string;
  dispositionDecidedDate?: string;
  dispositionServedDate?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authorityRecordSchema: Schema<AuthorityRecord> = s.object<AuthorityRecord>(
  {
    docketNumber: s.optional(s.string()),
    subNumber: s.optional(s.string()),
    authorityType: s.optional(s.string()),
    originalAction: s.optional(s.string()),
    originalServedDate: s.optional(s.dateOnly()),
    dispositionAction: s.optional(s.string()),
    dispositionDecidedDate: s.optional(s.dateOnly()),
    dispositionServedDate: s.optional(s.dateOnly()),
    _keysMap: {
      docketNumber: "docket_number",
      subNumber: "sub_number",
      authorityType: "authority_type",
      originalAction: "original_action",
      originalServedDate: "original_served_date",
      dispositionAction: "disposition_action",
      dispositionDecidedDate: "disposition_decided_date",
      dispositionServedDate: "disposition_served_date",
    },
  },
  { additionalProperties: s.json() },
);

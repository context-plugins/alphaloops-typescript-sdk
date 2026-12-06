import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GvwrClasses = {
  class1?: number | null;
  class2?: number | null;
  class3?: number | null;
  class4?: number | null;
  class5?: number | null;
  class6?: number | null;
  class7?: number | null;
  class8?: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gvwrClassesSchema: Schema<GvwrClasses> = s.object<GvwrClasses>(
  {
    class1: s.optionalNullable(s.int()),
    class2: s.optionalNullable(s.int()),
    class3: s.optionalNullable(s.int()),
    class4: s.optionalNullable(s.int()),
    class5: s.optionalNullable(s.int()),
    class6: s.optionalNullable(s.int()),
    class7: s.optionalNullable(s.int()),
    class8: s.optionalNullable(s.int()),
    _keysMap: {
      class1: "class_1",
      class2: "class_2",
      class3: "class_3",
      class4: "class_4",
      class5: "class_5",
      class6: "class_6",
      class7: "class_7",
      class8: "class_8",
    },
  },
  { additionalProperties: s.json() },
);

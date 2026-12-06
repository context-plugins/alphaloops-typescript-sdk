import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Category = {
  Contact: "contact",
  Address: "address",
  Fleet: "fleet",
  Operations: "operations",
  Authority: "authority",
  People: "people",
} as const;
export type Category = (typeof Category)[keyof typeof Category] | (string & {});

export const categorySchema: EnumSchema<Category> = s.enumOf<Category>(Category);

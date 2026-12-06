import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sentimentSchema, type Sentiment } from "./sentiment.js";

export type NewsArticle = {
  id?: string;
  title?: string;
  description?: string;
  url?: string;
  source?: string;
  date?: Date;
  type?: string;
  sentiment?: Sentiment;
  imageUrl?: string | null;
  categories?: string[];
  topics?: string[];
  people?: string[];
  companies?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const newsArticleProperties: s.Shape<NewsArticle> = {
  id: s.optional(s.string()),
  title: s.optional(s.string()),
  description: s.optional(s.string()),
  url: s.optional(s.string()),
  source: s.optional(s.string()),
  date: s.optional(s.dateTime()),
  type: s.optional(s.string()),
  sentiment: s.optional(s.lazy(() => sentimentSchema)),
  imageUrl: s.optionalNullable(s.string()),
  categories: s.optional(s.array(s.string())),
  topics: s.optional(s.array(s.string())),
  people: s.optional(s.array(s.string())),
  companies: s.optional(s.array(s.string())),
  _keysMap: {
    imageUrl: "image_url",
  },
};

export const newsArticleInternalSchema: Schema<NewsArticle> = s.object<NewsArticle>(newsArticleProperties, {
  additionalProperties: s.json(),
});

export const newsArticleSchema: Schema<NewsArticle> = s.lazySchema(() =>
  s.object<NewsArticle>(
    {
      ...newsArticleProperties,
      url: s.optional(s.string().check(s.url())),
      imageUrl: s.optionalNullable(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);

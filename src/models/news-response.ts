import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { newsArticleInternalSchema, newsArticleSchema, type NewsArticle } from "./news-article.js";

export type NewsResponse = {
  dotNumber?: string;
  totalResults?: number;
  articles?: NewsArticle[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const newsResponseProperties: s.Shape<NewsResponse> = {
  dotNumber: s.optional(s.string()),
  totalResults: s.optional(s.int()),
  articles: s.optional(s.array(s.lazy(() => newsArticleInternalSchema))),
  _keysMap: {
    dotNumber: "dot_number",
    totalResults: "total_results",
  },
};

export const newsResponseInternalSchema: Schema<NewsResponse> = s.object<NewsResponse>(
  newsResponseProperties,
  { additionalProperties: s.json() },
);

export const newsResponseSchema: Schema<NewsResponse> = s.lazySchema(() =>
  s.object<NewsResponse>(
    {
      ...newsResponseProperties,
      articles: s.optional(s.array(s.lazy(() => newsArticleSchema))),
    },
    { additionalProperties: s.json() },
  ),
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { riskSignalLevelSchema, type RiskSignalLevel } from "./risk-signal-level.js";

export type RecentActivity = {
  /** Derived severity for a single signal category. */
  level?: RiskSignalLevel;
  subtitle?: string;
  negativeArticleCount?: number;
  articleCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recentActivitySchema: Schema<RecentActivity> = s.object<RecentActivity>(
  {
    level: s.optional(s.lazy(() => riskSignalLevelSchema)),
    subtitle: s.optional(s.string()),
    negativeArticleCount: s.optional(s.int()),
    articleCount: s.optional(s.int()),
    _keysMap: {
      negativeArticleCount: "negative_article_count",
      articleCount: "article_count",
    },
  },
  { additionalProperties: s.json() },
);

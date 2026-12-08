import * as v from "valibot";
import { article_schema } from "./types.ts";

const articles_raw = import.meta.glob("/src/lib/content/blog/*.svx", {
  query: "?metadata",
  import: "metadata",
  eager: true,
});

export const articles = Object.entries(articles_raw)
  .map(([path, metadata]) => ({
    ...v.parse(article_schema, metadata),
    slug: path.slice(path.lastIndexOf("/") + 1, -".svx".length),
  }))
  .filter((article) => article.published)
  .sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

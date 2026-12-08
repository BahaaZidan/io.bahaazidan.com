import { resolve } from "$app/paths";
import { XMLBuilder } from "fast-xml-parser";

import { BASE_URL } from "#lib/constants.ts";
import { articles } from "#lib/content/blog/articles.ts";

import type { RequestHandler } from "./$types";

export const prerender = true;

export const GET: RequestHandler = () => {
  const sitemapObject = {
    urlset: {
      "@_xmlns": "http://www.sitemaps.org/schemas/sitemap/0.9",
      url: [
        { loc: BASE_URL },
        ...articles.map((post) => ({
          loc: new URL(resolve("/blog/[slug]", { slug: post.slug }), BASE_URL).href,
          lastmod: (post.lastMod ?? post.pubDate).toISOString().slice(0, 10),
        })),
      ],
    },
  };

  const builder = new XMLBuilder({
    ignoreAttributes: false,
    format: true,
  });

  const sitemapXml = builder.build(sitemapObject);

  return new Response(sitemapXml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};

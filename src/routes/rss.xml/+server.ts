import { resolve } from "$app/paths";
import { XMLBuilder } from "fast-xml-parser";

import { BASE_URL, DEFAULT_DESCRIPTION, DEFAULT_TITLE } from "#lib/constants.ts";
import { articles } from "#lib/content/blog/articles.ts";

import type { RequestHandler } from "./$types";

export const prerender = true;

export const GET: RequestHandler = () => {
  const posts = articles.slice(0, 15);

  const rssObject = {
    rss: {
      "@_version": "2.0",
      "@_xmlns:atom": "http://www.w3.org/2005/Atom",
      "@_xmlns:dc": "http://purl.org/dc/elements/1.1/",
      channel: {
        title: DEFAULT_TITLE,
        link: BASE_URL,
        description: DEFAULT_DESCRIPTION,
        language: "en-us",
        pubDate: posts[0]?.pubDate.toUTCString(),
        "atom:link": {
          "@_href": new URL(resolve("/rss.xml"), BASE_URL).href,
          "@_rel": "self",
          "@_type": "application/rss+xml",
        },
        item: posts.map((post) => {
          const url = new URL(resolve("/blog/[slug]", { slug: post.slug }), BASE_URL).href;

          return {
            title: post.title,
            link: url,
            guid: url,
            description: post.description,
            pubDate: post.pubDate.toUTCString(),
            "dc:date": post.lastMod?.toISOString(),
          };
        }),
      },
    },
  };

  const builder = new XMLBuilder({
    ignoreAttributes: false,
    format: true,
  });

  const rssXml = builder.build(rssObject);

  return new Response(rssXml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
};

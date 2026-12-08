import { error } from "@sveltejs/kit";
import type { Component } from "svelte";
import * as v from "valibot";
import type { PageLoad } from "./$types";
import { article_schema } from "#lib/content/blog/types.ts";

const posts = import.meta.glob<{
  default: Component;
  metadata: any;
}>("/src/lib/content/blog/*.svx");

export const load: PageLoad = async ({ params }) => {
  const post = posts[`/src/lib/content/blog/${params.slug}.svx`];

  if (!post) error(404, "Post not found");

  const { default: Content, metadata } = await post();
  const parsed_metadata = v.parse(article_schema, metadata);

  if (!parsed_metadata.published) error(404, "Post not found");

  return { Content, metadata: parsed_metadata };
};

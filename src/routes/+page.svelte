<script lang="ts">
  import { resolve } from "$app/paths";
  import { BASE_URL, DEFAULT_DESCRIPTION, DEFAULT_TITLE } from "#lib/constants.ts";
  import type { PageProps } from "./$types";

  let { data }: PageProps = $props();
</script>

<svelte:head>
  <title>{DEFAULT_TITLE}</title>
  <meta name="description" content={DEFAULT_DESCRIPTION} />
  <link rel="canonical" href={BASE_URL} />
  <link
    rel="alternate"
    type="application/rss+xml"
    title={DEFAULT_TITLE}
    href={resolve("/rss.xml")}
  />

  <meta property="og:type" content="website" />
  <meta property="og:url" content={BASE_URL} />
  <meta property="og:title" content={DEFAULT_TITLE} />
  <meta property="og:description" content={DEFAULT_DESCRIPTION} />
  <meta name="twitter:card" content="summary" />
</svelte:head>

<div class="flex flex-col">
  <h1 class="text-xl font-bold">Bahaa Zidan's Blog</h1>
  <div class="flex gap-3">
    <a class="hover:underline" href="mailto:io@bahaazidan.com">email</a>
    <a class="hover:underline" href="/rss.xml">rss</a>
  </div>
  <ul class="mt-4">
    {#each data.articles as article (article.slug)}
      <li class="flex flex-col">
        <a
          class="text-lg font-semibold hover:underline"
          href={resolve("/blog/[slug]", { slug: article.slug })}
        >
          {article.title}
        </a>
        <time class="" datetime={article.pubDate.toString()}>
          {article.pubDate.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </time>
      </li>
    {/each}
  </ul>
</div>

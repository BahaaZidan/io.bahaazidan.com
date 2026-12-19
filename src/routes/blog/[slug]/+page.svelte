<script lang="ts">
  import { page } from "$app/state";
  import { BASE_URL, DEFAULT_TITLE } from "#lib/constants.ts";
  import type { PageProps } from "./$types";

  let { data }: PageProps = $props();
  const canonical_url = $derived(new URL(page.url.pathname, BASE_URL).href);
</script>

<svelte:head>
  <title>{data.metadata.title}</title>
  <meta name="description" content={data.metadata.description} />
  <link rel="canonical" href={canonical_url} />

  <meta property="og:type" content="article" />
  <meta property="og:url" content={canonical_url} />
  <meta property="og:site_name" content={DEFAULT_TITLE} />
  <meta property="og:title" content={data.metadata.title} />
  <meta property="og:description" content={data.metadata.description} />
  <meta property="article:published_time" content={data.metadata.pubDate.toISOString()} />
  {#if data.metadata.lastMod}
    <meta property="article:modified_time" content={data.metadata.lastMod.toISOString()} />
  {/if}
  <meta name="twitter:card" content="summary" />
</svelte:head>

<article class="w-full max-w-full p-2">
  <div class="prose m-auto">
    <h1>{data.metadata.title}</h1>
    <div>
      Published on <time class="font-semibold" datetime={data.metadata.pubDate.toString()}>
        {data.metadata.pubDate.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })}
      </time>
    </div>
    <data.Content />
    <footer class="flex gap-3 flex-col md:flex-row">
      <div>
        Written by <a href="mailto:io@bahaazidan.com">io@bahaazidan.com</a>
      </div>
      <div class="hidden md:block">-</div>
      <a class="hover:underline" href="/rss.xml">rss</a>
    </footer>
  </div>
</article>

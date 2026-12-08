import { anchors } from "@mdsvex/plugin-anchors";
import { callouts } from "@mdsvex/plugin-callouts";
import { citations } from "@mdsvex/plugin-citations";
import { code_blocks } from "@mdsvex/plugin-code-blocks";
import { diagram } from "@mdsvex/plugin-diagram";
import { elements } from "@mdsvex/plugin-elements";
import { embeds } from "@mdsvex/plugin-embeds";
import { emoji } from "@mdsvex/plugin-emoji";
import { external_links } from "@mdsvex/plugin-external-links";
import { figures } from "@mdsvex/plugin-figures";
import { link_check } from "@mdsvex/plugin-link-check";
import { numbering } from "@mdsvex/plugin-numbering";
import { page_data } from "@mdsvex/plugin-page-data";
import { references } from "@mdsvex/plugin-references";
import { steps } from "@mdsvex/plugin-steps";
import { tabs } from "@mdsvex/plugin-tabs";
import { toc } from "@mdsvex/plugin-toc";
import adapter from "@sveltejs/adapter-cloudflare";
import { enhancedImages } from "@sveltejs/enhanced-img";
import { sveltekit } from "@sveltejs/kit/vite";
import tailwindcss from "@tailwindcss/vite";
import { mdsvex } from "mdsvex";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    mdsvex({
      extensions: [".svx"],
      heading_ids: true,
      unwrap_images: true,
      plugins: [
        callouts(),
        elements(),
        steps(),
        tabs(),
        emoji(),
        code_blocks(),
        diagram(),
        embeds(),
        figures(),
        anchors(),
        toc(),
        external_links(),
        references(),
        citations(),
        numbering(),
        page_data(),
        link_check(),
      ],
    }),
    enhancedImages(),
    tailwindcss(),
    sveltekit({
      compilerOptions: {
        // Force runes mode for the project, except for libraries. Can be removed in svelte 6.
        runes: ({ filename }) =>
          filename.split(/[/\\]/).includes("node_modules") ? undefined : true,
      },
      adapter: adapter(),
    }),
  ],
});

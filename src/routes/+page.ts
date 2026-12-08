import { articles } from "#lib/content/blog/articles.ts";
import type { PageLoad } from "./$types";

export const load: PageLoad = () => ({ articles });

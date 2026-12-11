import type { MetadataRoute } from "next";
import { LANGS, SITE, getPosts, pageSlugs, postHref } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const urls = LANGS.flatMap((lang) => [
    `/${lang}`, `/${lang}/posts`,
    ...pageSlugs().map((s) => `/${lang}/${s}`),
    ...getPosts(lang).map(postHref),
  ]);
  return urls.map((u) => ({ url: SITE + u }));
}

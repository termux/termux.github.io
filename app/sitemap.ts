import type { MetadataRoute } from "next";
import { LANGS, SITE, getPosts, pageExists, pageSlugs, postHref } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const urls = LANGS.flatMap((lang) => [
    `/${lang}`, `/${lang}/posts`,
    ...pageSlugs().filter((s) => pageExists(lang, s)).map((s) => `/${lang}/${s}`),
    ...getPosts(lang).map(postHref),
  ]);
  return urls.map((u) => ({ url: SITE + u }));
}

import { LANGS, SITE, getPosts, pageExists, pageSlugs, postHref } from "@/lib/content";
export const dynamic = "force-static";

// Same idea as the old /sitemaps.xml: posts with lastmod and en/cn alternates.
export function GET() {
  const posts = LANGS.flatMap((l) => getPosts(l));
  const key = (p: (typeof posts)[number]) => `${p.category}/${p.year}/${p.month}/${p.day}/${p.slug}`;
  const urls = posts.map((p) => {
    const alts = posts.filter((q) => key(q) === key(p)).map((q) =>
      `<xhtml:link rel="alternate" hreflang="${q.lang === "cn" ? "zh-CN" : "en"}" href="${SITE}${postHref(q)}"/>`).join("");
    return `<url><loc>${SITE}${postHref(p)}</loc><lastmod>${new Date(p.lastModified ?? p.date).toISOString()}</lastmod>${alts}</url>`;
  });
  const pages = LANGS.flatMap((l) => [`/${l}`, `/${l}/posts`, ...pageSlugs().filter((s) => pageExists(l, s)).map((s) => `/${l}/${s}`)]).map((u) => `<url><loc>${SITE}${u}</loc></url>`);
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join("")}${pages.join("")}</urlset>`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}

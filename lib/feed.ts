import { LANGS, SITE, getPosts, postHref, type Post } from "@/lib/content";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export const allPosts = () => LANGS.flatMap((l) => getPosts(l)).sort((a, b) => b.date.localeCompare(a.date));

/** Atom feed, like jekyll-feed produced (main feed = latest 10; one extra feed per configured category). */
export function atom(self: string, posts: Post[]) {
  const iso = (d: string) => new Date(d).toISOString();
  const entries = posts.map((p) => `<entry><title>${esc(p.title)}</title>` +
    `<link href="${SITE}${postHref(p)}" rel="alternate" type="text/html"/>` +
    `<published>${iso(p.date)}</published><updated>${iso(p.lastModified ?? p.date)}</updated>` +
    `<id>${SITE}${postHref(p)}</id><category term="${p.category}"/><summary type="html">${esc(p.excerpt)}</summary></entry>`).join("");
  const xml = `<?xml version="1.0" encoding="utf-8"?><feed xmlns="http://www.w3.org/2005/Atom"><title>Termux</title>` +
    `<link href="${SITE}${self}" rel="self" type="application/atom+xml"/><link href="${SITE}/" rel="alternate" type="text/html"/>` +
    `<updated>${posts[0] ? iso(posts[0].date) : new Date(0).toISOString()}</updated><id>${SITE}${self}</id>${entries}</feed>`;
  return new Response(xml, { headers: { "Content-Type": "application/atom+xml; charset=utf-8" } });
}

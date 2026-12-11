import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeStringify from "rehype-stringify";
import i18n from "@/content/data/i18n.json";

export const SITE = "https://termux.dev";
export const LANGS = ["en", "cn"] as const;
export type Lang = (typeof LANGS)[number];
export const hrefLang = (l: Lang) => (l === "cn" ? "zh-CN" : "en");
export const isLang = (v: string): v is Lang => (LANGS as readonly string[]).includes(v);
export const CATEGORIES = ["general", "apps", "packages", "security"] as const;

export const t = (lang: Lang) => i18n[lang];
export const langInfo = i18n.languages;
export const catLabel = (lang: Lang, c: string) =>
  (t(lang).posts as Record<string, string>)[c] ?? c;
export const SITE_SOURCE = "https://github.com/termux/termux.github.io";
export const postsTitle = (lang: Lang) => (lang === "cn" ? "文章" : "Posts");
export const catHeading = (lang: Lang, c: string) =>
  (t(lang).posts as Record<string, string>)[`${c}_posts`] ?? c;
/** Same format as the Jekyll site: YYYY/MM/DD */
export const formatDate = (iso: string, _lang?: Lang) => iso.replace(/-/g, "/");

const ROOT = path.join(process.cwd(), "content");

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype, { allowDangerousHtml: true })
  .use(rehypeRaw)
  .use(rehypeSlug)
  .use(rehypeAutolinkHeadings, {
    behavior: "prepend",
    properties: { className: ["anchor"], ariaHidden: "true", tabIndex: -1 },
    content: {
      type: "element", tagName: "svg",
      properties: { className: ["octicon", "octicon-link"], viewBox: "0 0 16 16", width: 16, height: 32, ariaHidden: "true" },
      children: [{ type: "element", tagName: "path", properties: { fillRule: "evenodd",
        d: "M7.775 3.275a.75.75 0 001.06 1.06l1.25-1.25a2 2 0 112.83 2.83l-2.5 2.5a2 2 0 01-2.83 0 .75.75 0 00-1.06 1.06 3.5 3.5 0 004.95 0l2.5-2.5a3.5 3.5 0 00-4.95-4.95l-1.25 1.25zm-4.69 9.64a2 2 0 010-2.83l2.5-2.5a2 2 0 012.83 0 .75.75 0 001.06-1.06 3.5 3.5 0 00-4.95 0l-2.5 2.5a3.5 3.5 0 004.95 4.95l1.25-1.25a.75.75 0 00-1.06-1.06l-1.25 1.25a2 2 0 01-2.83 0z" }, children: [] }],
    },
  })
  .use(rehypeStringify);

/** Markdown -> HTML at build time. Resolves the Liquid `{{- page.lang -}}` link and the
 *  @SITE__TITLE@ / @SITE__URL@ / @PAGE__LANG@ placeholders the Jekyll site used. */
export async function render(src: string, lang: Lang) {
  const text = src
    .replace(/\{\{-?\s*page\.lang\s*-?\}\}/g, lang)
    .replaceAll("@SITE__TITLE@", "Termux")
    .replaceAll("@SITE__URL@", SITE_SOURCE)
    .replaceAll("@PAGE__LANG@", lang);
  return String(await processor.process(text));
}

export type Post = {
  lang: Lang; category: string; year: string; month: string; day: string;
  slug: string; title: string; date: string; excerpt: string; body: string;
  author?: string; lastModified?: string; pageRef: string;
};

function excerptOf(md: string) {
  const para = md.split(/\n\s*\n/).map((s) => s.trim())
    .find((s) => s && !/^(#|>|-|\d+\.|\*\*|&nbsp;|<)/.test(s)) ?? "";
  const plain = para.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/[`*_]/g, "").replace(/\s+/g, " ");
  return plain.length > 200 ? plain.slice(0, 197).trimEnd() + "..." : plain;
}

// Markdown files are read once per build process, not once per page.
const postCache = new Map<Lang, Post[]>();

export function getPosts(lang: Lang): Post[] {
  const cached = postCache.get(lang);
  if (cached) return cached;
  const dir = path.join(ROOT, "posts", lang);
  if (!fs.existsSync(dir)) return [];
  const out: Post[] = [];
  for (const category of fs.readdirSync(dir)) {
    const cdir = path.join(dir, category);
    if (!fs.statSync(cdir).isDirectory()) continue;
    for (const file of fs.readdirSync(cdir)) {
      const m = /^(\d{4})-(\d{2})-(\d{2})-(.+)\.md$/.exec(file);
      if (!m) continue;
      const { data, content } = matter(fs.readFileSync(path.join(cdir, file), "utf8"));
      out.push({
        lang, category, year: m[1], month: m[2], day: m[3], slug: m[4],
        title: String(data.title ?? m[4]), date: `${m[1]}-${m[2]}-${m[3]}`,
        excerpt: excerptOf(content), body: content,
        author: data.author ? String(data.author) : undefined,
        pageRef: String(data.page_ref ?? `/posts/${category}/${m[1]}/${m[2]}/${m[3]}/${m[4]}.html`),
        lastModified: data.last_modified_at ? new Date(data.last_modified_at).toISOString().slice(0, 10) : undefined,
      });
    }
  }
  out.sort((a, b) => b.date.localeCompare(a.date));
  postCache.set(lang, out);
  return out;
}

export const postHref = (p: Post) =>
  `/${p.lang}/posts/${p.category}/${p.year}/${p.month}/${p.day}/${p.slug}`;

export function pageSlugs() {
  return fs.readdirSync(path.join(ROOT, "pages", "en"))
    .filter((f) => f.endsWith(".md")).map((f) => f.replace(/\.md$/, ""));
}

/** Page in the requested language, falling back to English (like the Jekyll site did). */
export async function getPage(lang: Lang, slug: string) {
  for (const l of [lang, "en"] as Lang[]) {
    const file = path.join(ROOT, "pages", l, `${slug}.md`);
    if (!fs.existsSync(file)) continue;
    const { data, content } = matter(fs.readFileSync(file, "utf8"));
    return { lang: l, title: data.title as string | undefined, html: await render(content, lang) };
  }
  return null;
}

export const pageExists = (lang: Lang, slug: string) =>
  fs.existsSync(path.join(ROOT, "pages", lang, `${slug}.md`));
/** Link target for a page; falls back to English when the page is not translated (as Jekyll's nav did). */
export const pageHref = (lang: Lang, slug: string) => `/${pageExists(lang, slug) ? lang : "en"}/${slug}`;

/** For every page/post path (without language prefix): where its translations live.
 *  Posts are matched through their `page_ref` front matter (like the Jekyll site), pages by file name. */
let translationsCache: Record<string, Record<string, string>> | undefined;
export function translations(): Record<string, Record<string, string>> {
  if (translationsCache) return translationsCache;
  const map: Record<string, Record<string, string>> = {};
  const groups = new Map<string, Record<string, string>>();
  for (const l of LANGS) {
    for (const p of getPosts(l)) {
      const g = groups.get(p.pageRef) ?? {};
      g[l] = `posts/${p.category}/${p.year}/${p.month}/${p.day}/${p.slug}`;
      groups.set(p.pageRef, g);
    }
  }
  for (const g of groups.values()) for (const l of Object.keys(g)) map[g[l]] = g;
  for (const l of LANGS) {
    for (const f of fs.readdirSync(path.join(ROOT, "pages", l))) {
      if (!f.endsWith(".md")) continue;
      const slug = f.slice(0, -3);
      const g = map[slug] ?? (map[slug] = {});
      g[l] = slug;
    }
  }
  translationsCache = map;
  return map;
}

/** hreflang alternates for a path without its language prefix ("" = home).
 *  Only languages that really have the page are listed; English is the x-default. */
export function languageAlternates(rest: string): Record<string, string> {
  const group = translations()[rest] ?? Object.fromEntries(LANGS.map((l) => [l, rest]));
  const out: Record<string, string> = {};
  for (const l of LANGS) {
    if (group[l] !== undefined) out[hrefLang(l)] = `/${l}${group[l] ? "/" + group[l] : ""}`;
  }
  if (out.en) out["x-default"] = out.en;
  return out;
}

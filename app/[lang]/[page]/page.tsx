import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LANGS, getPage, isLang, languageAlternates, pageSlugs } from "@/lib/content";

export const dynamicParams = false;
export function generateStaticParams() {
  return LANGS.flatMap((lang) => pageSlugs().map((page) => ({ lang, page })));
}

type Props = { params: Promise<{ lang: string; page: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, page } = await params;
  if (!isLang(lang)) return {};
  const p = await getPage(lang, page);
  return { title: p?.title ?? (page === "docs" ? "Docs" : page), // Untranslated pages fall back to English: point search engines at the English URL.
    alternates: { canonical: `/${p?.lang ?? lang}/${page}`, languages: languageAlternates(page) } };
}

export default async function Page({ params }: Props) {
  const { lang, page } = await params;
  if (!isLang(lang)) notFound();
  const p = await getPage(lang, page);
  if (!p) notFound();
  return (
    <article className="wrap prose" lang={p.lang === "cn" ? "zh-CN" : "en"}>
      {p.title && page !== "docs" && <h1>{p.title}</h1>}
      <div dangerouslySetInnerHTML={{ __html: p.html }} />
    </article>
  );
}

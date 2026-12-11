import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LANGS, formatDate, getPosts, isLang, languageAlternates, postHref, render } from "@/lib/content";

export const dynamicParams = false;
export function generateStaticParams() {
  return LANGS.flatMap((lang) =>
    getPosts(lang).map(({ category, year, month, day, slug }) => ({ lang, category, year, month, day, slug })));
}

type Params = { lang: string; category: string; year: string; month: string; day: string; slug: string };
const find = (p: Params) =>
  isLang(p.lang) ? getPosts(p.lang).find((x) => x.category === p.category && x.year === p.year &&
    x.month === p.month && x.day === p.day && x.slug === p.slug) : undefined;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const post = find(await params);
  return post ? { title: post.title, description: post.excerpt, openGraph: { type: "article", publishedTime: post.date },
    alternates: { canonical: postHref(post), languages: languageAlternates(postHref(post).split("/").slice(2).join("/")) } } : {};
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const post = find(await params);
  if (!post) notFound();
  return (
    <article className="wrap prose">
      <header>
        <h1>{post.title}</h1>
        <p className="meta">
          <time dateTime={post.date}><strong>Created:</strong> {formatDate(post.date)}</time>
          {post.lastModified && <time dateTime={post.lastModified}><strong>Last Modified:</strong> {formatDate(post.lastModified)}</time>}
          {post.author && <span><strong>Author:</strong> {post.author}</span>}
        </p>
      </header>
      <div dangerouslySetInnerHTML={{ __html: await render(post.body, post.lang) }} />
    </article>
  );
}

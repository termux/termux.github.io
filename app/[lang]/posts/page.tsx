import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PostList from "@/components/PostList";
import { CATEGORIES, catLabel, getPosts, isLang, languageAlternates, postsTitle, t } from "@/lib/content";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: isLang(lang) ? postsTitle(lang) : "Posts", alternates: { canonical: `/${lang}/posts`, languages: languageAlternates("posts") } };
}

export default async function Posts({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <div className="wrap prose">
      <h1>{postsTitle(lang)}</h1>
      <p className="chips">
        {CATEGORIES.map((c) => <Link key={c} href={`/${lang}/posts/${c}`}>{catLabel(lang, c)}</Link>)}
        <a href="/feed.xml">{t(lang).posts.subscribe_to_rss_feed}</a>.
      </p>
      <PostList posts={getPosts(lang)} />
    </div>
  );
}

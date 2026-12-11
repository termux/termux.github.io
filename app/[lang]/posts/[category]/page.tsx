import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PostList from "@/components/PostList";
import { CATEGORIES, LANGS, catHeading, getPosts, isLang, languageAlternates } from "@/lib/content";

export const dynamicParams = false;
export function generateStaticParams() {
  return LANGS.flatMap((lang) => CATEGORIES.map((category) => ({ lang, category })));
}

type Props = { params: Promise<{ lang: string; category: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, category } = await params;
  return { title: isLang(lang) ? catHeading(lang, category) : "Posts", alternates: { canonical: `/${lang}/posts/${category}`, languages: languageAlternates(`posts/${category}`) } };
}

export default async function Category({ params }: Props) {
  const { lang, category } = await params;
  if (!isLang(lang)) notFound();
  const posts = getPosts(lang).filter((p) => p.category === category);
  return (
    <div className="wrap prose">
      <h1>{catHeading(lang, category)} ({posts.length})</h1>
      <PostList posts={posts} />
    </div>
  );
}

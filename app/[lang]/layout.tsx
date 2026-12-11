import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HtmlLang from "@/components/HtmlLang";
import { LANGS, hrefLang, isLang } from "@/lib/content";

export const dynamicParams = false;
export function generateStaticParams() { return LANGS.map((lang) => ({ lang })); }

export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <div lang={hrefLang(lang)} className="shell">
      <HtmlLang lang={hrefLang(lang)} />
      <a className="skip" href="#main">Skip to content</a>
      <Header lang={lang} />
      <main id="main">{children}</main>
      <Footer lang={lang} />
    </div>
  );
}

import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { LANGS, isLang } from "@/lib/content";

export const dynamicParams = false;
export function generateStaticParams() { return LANGS.map((lang) => ({ lang })); }

export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <div lang={lang === "cn" ? "zh-CN" : "en"} className="shell">
      <a className="skip" href="#main">Skip to content</a>
      <Header lang={lang} />
      <main id="main">{children}</main>
      <Footer lang={lang} />
    </div>
  );
}

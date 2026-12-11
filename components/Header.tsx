import Link from "next/link";
import LangSwitch from "./LangSwitch";
import { pageHref, t, translations, type Lang } from "@/lib/content";

export default function Header({ lang }: { lang: Lang }) {
  const n = t(lang).nav;
  return (
    <header className="site-header">
      <div className="wrap bar">
        <Link href={`/${lang}`} className="logo">Termux</Link>
        <nav aria-label="Main">
          <Link href={pageHref(lang, "docs")}>{n.docs}</Link>
          <Link href={`/${lang}/posts`}>{n.posts}</Link>
          <a href="https://packages.termux.dev">{n.packages}</a>
          <Link href={pageHref(lang, "donate")}>{n.donate}</Link>
          <Link href={pageHref(lang, "security")}>{n.security}</Link>
          <Link href={pageHref(lang, "privacy-policy")}>{n.privacy_policy}</Link>
        </nav>
        <LangSwitch lang={lang} alts={translations()} />
      </div>
    </header>
  );
}

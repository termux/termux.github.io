"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LANGS = [{ code: "en", label: "English" }, { code: "cn", label: "中文" }];

export default function LangSwitch({ lang, alts }: { lang: string; alts: Record<string, Record<string, string>> }) {
  const rest = (usePathname() || "/").split("/").filter(Boolean).slice(1).join("/");
  const group = alts[rest]; // undefined for home, post lists, categories: those exist in every language
  return (
    <div className="langs">
      {LANGS.map((l) => {
        const target = l.code === lang ? rest : group ? group[l.code] : rest;
        if (target === undefined) return null; // no translation of this page: do not offer the language
        return (
          <Link key={l.code} href={`/${l.code}${target ? "/" + target : ""}`}
            hrefLang={l.code === "cn" ? "zh-CN" : "en"}
            aria-current={l.code === lang ? "true" : undefined}>{l.label}</Link>
        );
      })}
    </div>
  );
}

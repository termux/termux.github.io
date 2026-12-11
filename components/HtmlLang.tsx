"use client";
import { useEffect } from "react";

/** Keeps <html lang> right when navigating between languages without a full page load.
 *  The static HTML is already correct: scripts/postbuild.mjs rewrites it for /cn. */
export default function HtmlLang({ lang }: { lang: string }) {
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  return null;
}

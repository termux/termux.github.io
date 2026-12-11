import { redirect } from "next/navigation";
export const dynamicParams = false;
export function generateStaticParams() { return [{ lang: "en" }, { lang: "cn" }]; }
export default function R() { redirect("https://wiki.termux.dev/wiki/Community"); }

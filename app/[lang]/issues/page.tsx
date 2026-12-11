import { redirect } from "next/navigation";
export const dynamicParams = false;
export function generateStaticParams() { return [{ lang: "en" }, { lang: "cn" }]; }
export default function R() { redirect("https://github.com/termux/termux-packages/issues"); }

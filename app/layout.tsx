import type { Metadata, Viewport } from "next";
import { SITE } from "@/lib/content";
import "@fontsource/ibm-plex-sans/latin-400.css";
import "@fontsource/ibm-plex-sans/latin-600.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "@fontsource/ibm-plex-mono/latin-600.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Termux", template: "%s | Termux" },
  description: "Terminal emulator and Linux environment for Android.",
  openGraph: { siteName: "Termux", type: "website" },
  alternates: { types: { "application/atom+xml": "/feed.xml" } },
};
export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#F4F6F7" }, { media: "(prefers-color-scheme: dark)", color: "#0D1722" }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}

import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { DM_Mono, DM_Sans, Fraunces } from "next/font/google";
import type { ReactNode } from "react";
import { Sidebar } from "@/components/Sidebar";
import { site } from "@/content";
import { pageTitle } from "@/lib/routes";
import "./globals.css";

// Fraunces is loaded as a variable font: next/font only exposes the opsz axis with a variable weight.
const fraunces = Fraunces({ subsets: ["latin"], axes: ["opsz"], variable: "--font-fraunces" });
const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-dm-sans" });
// DM Mono has no arrow glyphs (→ ↗ ←). Without the Arial-based adjusted fallback they come from
// ui-monospace, as in reference.html.
const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  adjustFontFallback: false,
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: site.name, template: pageTitle("%s") },
  description: site.intro,
  openGraph: { type: "website", siteName: site.name, title: site.name, description: site.intro },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable} ${dmMono.variable}`}>
      <body>
        <div className="mx-auto flex max-w-page flex-wrap gap-x-gutter px-page-x">
          <Sidebar />
          <main className="max-w-content min-w-0 shrink grow-999 basis-main-min pt-main-top pb-16">{children}</main>
        </div>
        <Analytics />
      </body>
    </html>
  );
}

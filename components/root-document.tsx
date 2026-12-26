import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Baloo_Da_2, Hind_Siliguri } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getDictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import "@/app/globals.css";

// Both families cover Bangla and Latin, so product names match in either script.
const baloo = Baloo_Da_2({
  subsets: ["latin", "bengali"],
  variable: "--font-baloo",
});
const hind = Hind_Siliguri({
  subsets: ["latin", "bengali"],
  weight: ["400", "600"],
  variable: "--font-hind",
});

export function rootMetadata(lang: Locale): Metadata {
  const { brand, meta } = getDictionary(lang);
  return {
    title: { default: meta.title, template: `%s | ${brand}` },
    description: meta.description,
    openGraph: {
      siteName: brand,
      locale: lang === "bn" ? "bn_BD" : "en_US",
      type: "website",
    },
  };
}

export function RootDocument({
  lang,
  children,
}: {
  lang: Locale;
  children: ReactNode;
}) {
  return (
    <html lang={lang} className={cn(baloo.variable, hind.variable)}>
      <body className="font-sans">
        <SiteHeader lang={lang} />
        <main>{children}</main>
        <SiteFooter lang={lang} />
      </body>
    </html>
  );
}

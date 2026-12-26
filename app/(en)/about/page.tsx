import type { Metadata } from "next";
import { AboutPage } from "@/components/pages/about-page";
import { getDictionary } from "@/lib/dictionaries";
import { alternates } from "@/lib/i18n";

const t = getDictionary("en");

export const metadata: Metadata = {
  title: t.nav.about,
  description: t.about.metaDescription,
  alternates: alternates("en", "/about"),
};

export default function Page() {
  return <AboutPage lang="en" />;
}

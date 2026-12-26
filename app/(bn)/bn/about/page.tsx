import type { Metadata } from "next";
import { AboutPage } from "@/components/pages/about-page";
import { getDictionary } from "@/lib/dictionaries";
import { alternates } from "@/lib/i18n";

const t = getDictionary("bn");

export const metadata: Metadata = {
  title: t.nav.about,
  description: t.about.metaDescription,
  alternates: alternates("bn", "/about"),
};

export default function Page() {
  return <AboutPage lang="bn" />;
}

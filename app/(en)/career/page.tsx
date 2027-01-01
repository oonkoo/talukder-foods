import type { Metadata } from "next";
import { CareerPage } from "@/components/pages/career-page";
import { getDictionary } from "@/lib/dictionaries";
import { alternates } from "@/lib/i18n";

const t = getDictionary("en");

export const metadata: Metadata = {
  title: t.nav.career,
  description: t.career.metaDescription,
  alternates: alternates("en", "/career"),
};

export default function Page() {
  return <CareerPage lang="en" />;
}

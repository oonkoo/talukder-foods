import type { Metadata } from "next";
import { ContactPage } from "@/components/pages/contact-page";
import { getDictionary } from "@/lib/dictionaries";
import { alternates } from "@/lib/i18n";

const t = getDictionary("bn");

export const metadata: Metadata = {
  title: t.nav.contact,
  description: t.contact.metaDescription,
  alternates: alternates("bn", "/contact"),
};

export default function Page() {
  return <ContactPage lang="bn" />;
}

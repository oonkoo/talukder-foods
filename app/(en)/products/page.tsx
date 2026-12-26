import type { Metadata } from "next";
import { ProductsPage } from "@/components/pages/products-page";
import { getDictionary } from "@/lib/dictionaries";
import { alternates } from "@/lib/i18n";

const t = getDictionary("en");

export const metadata: Metadata = {
  title: t.nav.products,
  description: t.products.metaDescription,
  alternates: alternates("en", "/products"),
};

export default function Page() {
  return <ProductsPage lang="en" />;
}

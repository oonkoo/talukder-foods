import type { Metadata } from "next";
import { ProductsPage } from "@/components/pages/products-page";
import { getDictionary } from "@/lib/dictionaries";
import { alternates } from "@/lib/i18n";

const t = getDictionary("bn");

export const metadata: Metadata = {
  title: t.nav.products,
  description: t.products.metaDescription,
  alternates: alternates("bn", "/products"),
};

export default function Page() {
  return <ProductsPage lang="bn" />;
}

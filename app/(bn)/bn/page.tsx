import type { Metadata } from "next";
import { HomePage } from "@/components/pages/home-page";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = { alternates: alternates("bn", "/") };

export default function Page() {
  return <HomePage lang="bn" />;
}

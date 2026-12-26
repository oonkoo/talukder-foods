"use client";

import { Globe } from "lucide-react";
import { usePathname } from "next/navigation";
import { localePath, type Locale } from "@/lib/i18n";

/** Opens the current page in the other language. */
export function LanguageSwitcher({ lang }: { lang: Locale }) {
  const pathname = usePathname();
  const path = pathname.replace(/^\/bn(?=\/|$)/, "") || "/";
  const target: Locale = lang === "en" ? "bn" : "en";

  // A plain link: each language has its own root layout, so this is always a
  // full page load, and it still works before JavaScript is ready.
  return (
    <a
      href={localePath(target, path)}
      hrefLang={target}
      lang={target}
      className="inline-flex min-h-11 items-center gap-2 rounded-lg border-2 border-current px-4 text-lg font-semibold transition-colors hover:bg-primary hover:text-white"
    >
      <Globe aria-hidden className="size-5" />
      {target === "bn" ? "বাংলা" : "English"}
    </a>
  );
}

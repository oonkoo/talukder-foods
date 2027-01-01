import Image from "next/image";
import Link from "next/link";
import { getDictionary } from "@/lib/dictionaries";
import { localePath, type Locale } from "@/lib/i18n";
import { LanguageSwitcher } from "./language-switcher";
import { NavLinks } from "./nav-links";

export function SiteHeader({ lang }: { lang: Locale }) {
  const { brand, nav } = getDictionary(lang);
  const links = [
    { href: localePath(lang, "/products"), label: nav.products },
    { href: localePath(lang, "/about"), label: nav.about },
    { href: localePath(lang, "/career"), label: nav.career },
    { href: localePath(lang, "/contact"), label: nav.contact },
  ];
  return (
    <header className="bg-butter text-primary">
      <div className="page-wrap relative z-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-1 py-4">
        <Link
          href={localePath(lang, "/")}
          aria-label={nav.home}
          className="shrink-0 sm:mr-auto"
        >
          <Image
            src="/logo.webp"
            alt={brand}
            width={900}
            height={416}
            sizes="160px"
            preload
            className="h-auto w-28 sm:w-40"
          />
        </Link>
        {/* On phones the links drop to their own row under the logo. */}
        <div className="order-last w-full sm:order-none sm:w-auto">
          <NavLinks label={nav.label} links={links} />
        </div>
        <LanguageSwitcher lang={lang} />
      </div>
    </header>
  );
}

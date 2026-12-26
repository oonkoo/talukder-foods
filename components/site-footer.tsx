import Image from "next/image";
import { getDictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

export function SiteFooter({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  return (
    <footer className="on-dark pattern bg-primary text-white">
      <div className="page-wrap flex flex-col gap-8 py-12 sm:flex-row sm:items-center sm:justify-between">
        <Image
          src="/logo-on-dark.webp"
          alt={t.brand}
          width={900}
          height={416}
          sizes="180px"
          className="h-auto w-44"
        />
        <address className="flex flex-col gap-1 text-lg not-italic sm:text-right">
          <span>{t.address}</span>
          <a className="py-1 hover:underline" href={site.phoneHref}>
            {site.phone}
          </a>
          <a className="py-1 hover:underline" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <a className="py-1 hover:underline" href={site.facebook}>
            {t.facebook}
          </a>
        </address>
      </div>
    </footer>
  );
}

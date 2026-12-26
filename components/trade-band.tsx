import { ActionLink } from "./action-link";
import { getDictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { enquiryHref, site } from "@/lib/site";

export function TradeBand({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  return (
    <section className="on-dark pattern bg-red text-white">
      <div className="page-wrap grid gap-8 py-16 md:grid-cols-[1.3fr_1fr] md:items-end md:py-24">
        <div>
          <h2 className="text-4xl sm:text-6xl">
            {t.trade.title}
          </h2>
          <p className="mt-5 max-w-[56ch] text-xl">
            {t.trade.text}
          </p>
        </div>
        <div className="flex flex-col gap-3 md:items-end">
          <ActionLink href={enquiryHref(t)} tone="butter">
            {t.enquiry.button}
          </ActionLink>
          <a
            href={site.phoneHref}
            className="inline-flex min-h-11 items-center justify-center text-lg font-semibold underline underline-offset-4"
          >
            {t.trade.call} {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}

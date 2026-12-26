import { ActionLink } from "./action-link";
import { enquiryHref, site } from "@/lib/site";

export function TradeBand() {
  return (
    <section className="on-dark bg-red text-white">
      <div className="page-wrap grid gap-8 py-16 md:grid-cols-[1.3fr_1fr] md:items-end md:py-24">
        <div>
          <h2 className="text-4xl sm:text-6xl">
            Stock Talukder Foods in your market
          </h2>
          <p className="mt-5 max-w-[56ch] text-xl">
            We want to work with importers, distributors and retailers outside
            Bangladesh. Tell us what your customers need, including any custom
            products or packaging.
          </p>
        </div>
        <div className="flex flex-col gap-3 md:items-end">
          <ActionLink href={enquiryHref} tone="butter">
            Email an export enquiry
          </ActionLink>
          <a
            href={site.phoneHref}
            className="inline-flex min-h-11 items-center justify-center text-lg font-semibold underline underline-offset-4"
          >
            Call {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}

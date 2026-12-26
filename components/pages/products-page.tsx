import Image from "next/image";
import { TradeBand } from "@/components/trade-band";
import { getDictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { shelves } from "@/lib/products";
import { cn } from "@/lib/utils";

export function ProductsPage({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  return (
    <>
      <div className="pattern pattern-under-header bg-butter text-primary">
        <div className="page-wrap pt-8 pb-12 sm:pt-12 sm:pb-16">
          <h1 className="text-5xl sm:text-7xl">{t.products.title}</h1>
          <p className="mt-4 max-w-[52ch] text-xl">
            {t.products.intro}
          </p>
        </div>
      </div>

      <div className="page-wrap flex flex-col gap-20 py-16 md:gap-28 md:py-24">
        {shelves.map((shelf, i) => (
          <section key={shelf.id} id={shelf.id} className="scroll-mt-8">
            <h2 className="text-4xl text-primary sm:text-5xl">{shelf.title[lang]}</h2>
            <ul className="mt-8 flex flex-wrap gap-y-12">
              {shelf.products.map((product) => (
                <li
                  key={product.slug}
                  id={product.slug}
                  className={cn(
                    "scroll-mt-8 grow",
                    product.wide
                      ? "basis-full lg:basis-0 lg:grow-[1.6]"
                      : "basis-1/2 lg:basis-0",
                  )}
                >
                  <div className="-mr-px flex h-60 items-end justify-center border-b-[14px] border-primary px-3 sm:h-80">
                    <Image
                      {...product.image}
                      alt={`${lang === "bn" ? product.bangla : product.name} ${t.products.pack}`}
                      loading={i === 0 ? "eager" : "lazy"}
                      sizes="(min-width: 1024px) 28vw, 80vw"
                      className="h-auto max-h-full w-auto max-w-full object-contain object-bottom"
                    />
                  </div>
                  <div className="pt-4 pr-5">
                    <h3 className="text-2xl text-primary">
                      {lang === "bn" ? product.bangla : product.name}
                    </h3>
                    <p
                      lang={lang === "bn" ? "en" : "bn"}
                      className="font-heading text-xl text-red"
                    >
                      {lang === "bn" ? product.name : product.bangla}
                    </p>
                    <p className="mt-2 max-w-[32ch] text-lg">
                      {product.description[lang]}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <TradeBand lang={lang} />
    </>
  );
}

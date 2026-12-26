import type { Metadata } from "next";
import Image from "next/image";
import { TradeBand } from "@/components/trade-band";
import { shelves } from "@/lib/products";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Products",
  description:
    "The Talukder Foods range: bread, toast, chanachur, nimok para, chira vhaga, cookies and lachcha semai.",
};

export default function ProductsPage() {
  return (
    <>
      <div className="bg-butter text-primary">
        <div className="page-wrap pt-8 pb-12 sm:pt-12 sm:pb-16">
          <h1 className="text-5xl sm:text-7xl">Our products</h1>
          <p className="mt-4 max-w-[52ch] text-xl">
            Bread for the morning, snacks for tea and semai for celebrations.
          </p>
        </div>
      </div>

      <div className="page-wrap flex flex-col gap-20 py-16 md:gap-28 md:py-24">
        {shelves.map((shelf, i) => (
          <section key={shelf.id} id={shelf.id} className="scroll-mt-8">
            <h2 className="text-4xl text-primary sm:text-5xl">{shelf.title}</h2>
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
                      alt={`${product.name} pack`}
                      loading={i === 0 ? "eager" : "lazy"}
                      sizes="(min-width: 1024px) 28vw, 80vw"
                      className="h-auto max-h-full w-auto max-w-full object-contain object-bottom"
                    />
                  </div>
                  <div className="pt-4 pr-5">
                    <h3 className="text-2xl text-primary">{product.name}</h3>
                    <p lang="bn" className="font-heading text-xl text-red">
                      {product.bangla}
                    </p>
                    <p className="mt-2 max-w-[32ch] text-lg">
                      {product.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <TradeBand />
    </>
  );
}

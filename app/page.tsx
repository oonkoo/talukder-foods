import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ActionLink } from "@/components/action-link";
import { TradeBand } from "@/components/trade-band";
import { heroProducts } from "@/lib/products";

const milestones = [
  {
    year: "1981",
    text: "We start out as a family-run bakery in Hazaribagh.",
  },
  {
    year: "1986",
    text: "We move to Mirpur, Dhaka, and set up our own factory, Talukder Bread and Biscuit Factory.",
  },
  {
    year: "2013",
    text: "We open our own retail outlets under the Talukder Foods name.",
  },
];

export default function Home() {
  return (
    <>
      <section className="overflow-hidden bg-butter text-primary">
        <div className="page-wrap pt-6 sm:pt-8">
          <h1 className="max-w-[17ch] text-[clamp(2.9rem,6.4vw,5.5rem)] leading-[0.95]">
            Everyday family favourites from Bangladesh
          </h1>
          <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-[48ch] text-xl">
              Talukder Foods has made bread, biscuits and snacks since 1981. We
              are now looking for partners to bring them to more countries.
            </p>
            <div className="flex flex-wrap gap-3">
              <ActionLink href="/products">See our products</ActionLink>
              <ActionLink href="/contact" tone="outline">
                Become a partner
              </ActionLink>
            </div>
          </div>
        </div>

        <div className="mt-8 overflow-x-auto overflow-y-hidden [scrollbar-width:none]">
          <div className="min-w-max bg-[linear-gradient(to_top,var(--primary)_4rem,transparent_4rem)] lg:min-w-0">
            <ul className="mx-auto flex max-w-[80rem] items-end justify-between gap-5 px-5 pt-3 lg:gap-6 lg:px-12">
              {heroProducts.map((product, i) => (
                <li
                  key={product.slug}
                  className="set-down w-32 shrink-0 sm:w-40 lg:w-auto lg:flex-1"
                  style={{ "--i": i } as CSSProperties}
                >
                  <Link
                    href={`/products#${product.slug}`}
                    className="group block"
                  >
                    <Image
                      {...product.image}
                      alt=""
                      sizes="(min-width: 1024px) 13vw, 160px"
                      loading="eager"
                      className="mx-auto h-auto max-h-64 w-full object-contain object-bottom transition-transform duration-200 group-hover:-translate-y-2 motion-reduce:transition-none"
                    />
                    <span className="flex h-16 items-center justify-center text-center text-base leading-tight font-semibold text-white group-hover:underline lg:text-lg">
                      {product.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="on-dark bg-primary text-white">
        <div className="page-wrap py-16 md:py-24">
          <h2 className="max-w-[18ch] text-4xl text-butter sm:text-6xl">
            From one family bakery to our own factory and shops
          </h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
            {milestones.map(({ year, text }) => (
              <li key={year}>
                <span className="font-heading text-6xl leading-none font-extrabold">
                  {year}
                </span>
                <p className="mt-3 max-w-[34ch] text-xl">{text}</p>
              </li>
            ))}
          </ol>
          <Link
            href="/about"
            className="mt-12 inline-flex min-h-11 items-center text-xl font-semibold text-butter underline underline-offset-4"
          >
            Read our story
          </Link>
        </div>
      </section>

      <section className="overflow-hidden">
        <h2 className="sr-only">What we make</h2>
        <div className="grid md:grid-cols-2">
          <Link
            href="/products#savoury-snacks"
            className="group on-dark relative flex min-h-[26rem] flex-col overflow-hidden bg-teal p-6 text-white sm:p-10 md:row-span-2 md:min-h-[46rem]"
          >
            <h3 className="text-4xl group-hover:underline sm:text-6xl">
              Savoury snacks
            </h3>
            <p className="mt-3 max-w-[30ch] text-xl">
              Chanachur, nimok para and chira vhaga, ready for tea time.
            </p>
            <Image
              src="/products/nimok-plate.webp"
              alt="A plate of diamond-cut nimok para"
              width={1017}
              height={1000}
              sizes="(min-width: 768px) 46vw, 90vw"
              className="absolute -right-12 -bottom-28 h-auto w-[82%] md:-right-16 md:-bottom-20 md:w-[92%]"
            />
          </Link>
          <Link
            href="/products#cookies-and-semai"
            className="group flex flex-col justify-between gap-6 bg-butter p-6 text-primary sm:p-10"
          >
            <div>
              <h3 className="text-4xl group-hover:underline sm:text-5xl">
                Lachcha semai
              </h3>
              <p className="mt-3 max-w-[34ch] text-xl">
                Fine vermicelli for Eid mornings and everyday desserts.
              </p>
            </div>
            <Image
              src="/products/semai-bowl.webp"
              alt="A bowl of semai in milk, topped with nuts"
              width={1011}
              height={450}
              sizes="(min-width: 768px) 30vw, 80vw"
              className="ml-auto h-auto w-4/5 max-w-md"
            />
          </Link>
          <Link
            href="/products#fair-break-cookies"
            className="group relative flex min-h-80 flex-col overflow-hidden bg-muted p-6 text-primary sm:p-10"
          >
            <h3 className="text-4xl group-hover:underline sm:text-5xl">
              Cookies
            </h3>
            <p className="mt-3 max-w-[20ch] text-xl">
              Fair Break Cookies, sold by the tub.
            </p>
            <Image
              src="/products/cookies-plate.webp"
              alt="A plate of Fair Break Cookies"
              width={997}
              height={1000}
              sizes="(min-width: 768px) 28vw, 60vw"
              className="absolute -right-10 -bottom-20 h-auto w-3/5 max-w-sm"
            />
          </Link>
        </div>
      </section>

      <TradeBand />
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import { TradeBand } from "@/components/trade-band";

export const metadata: Metadata = {
  title: "About",
  description:
    "Talukder Foods began in 1981 as a family-run bakery in Hazaribagh, Bangladesh. Read our story, mission and how we work.",
};

const approach = [
  {
    title: "Careful ingredient selection",
    text: "We focus on selecting suitable ingredients to support product quality, consistency and taste.",
  },
  {
    title: "Skilled baking and production",
    text: "Our products are made through established bakery practices, supported by attention to detail at each stage.",
  },
  {
    title: "Process and quality checks",
    text: "We place importance on monitoring production processes and checking products to support consistent results.",
  },
  {
    title: "Packaging for the market",
    text: "We aim to present products in suitable packaging formats and consider buyer and market requirements when discussing export opportunities.",
  },
];

export default function AboutPage() {
  return (
    <>
      <div className="overflow-hidden bg-butter text-primary">
        <div className="page-wrap grid items-end gap-8 pt-8 sm:pt-12 lg:grid-cols-[1.5fr_1fr]">
          <h1 className="max-w-[14ch] pb-4 text-5xl sm:text-7xl lg:pb-16">
            45 years of baking in Bangladesh
          </h1>
          <Image
            src="/products/family-bread.webp"
            alt="Talukder Family Bread"
            width={683}
            height={1000}
            sizes="260px"
            preload
            className="h-auto w-44 justify-self-center sm:w-60"
          />
        </div>
      </div>

      <section className="page-wrap grid gap-8 py-16 md:grid-cols-[1fr_1.6fr] md:gap-16 md:py-24">
        <h2 className="text-4xl text-primary sm:text-5xl">Our story</h2>
        <div className="flex max-w-[66ch] flex-col gap-5 text-xl leading-relaxed">
          <p>
            Talukder Foods began its journey in 1981 as a family-run bakery in
            Hazaribagh, Bangladesh. Built on a belief in good-quality food and
            customer trust, the business steadily expanded its range of bakery
            and confectionery products.
          </p>
          <p>
            In 1986, the company moved to Mirpur, Dhaka, and established its own
            production facility under the name Talukder Bread and Biscuit
            Factory. In 2013, the business introduced its own retail outlets
            under the Talukder Foods name, bringing its products closer to
            consumers.
          </p>
          <p>
            Today, with more than four decades of experience, Talukder Foods
            continues to build on its bakery heritage. As we look towards
            international markets, our focus is on developing products and
            partnerships that reflect the taste of Bangladesh while meeting the
            expectations of customers around the world.
          </p>
        </div>
      </section>

      <section className="on-dark bg-primary text-white">
        <div className="page-wrap grid gap-12 py-16 md:grid-cols-2 md:gap-16 md:py-24">
          <div>
            <h2 className="text-4xl text-butter sm:text-5xl">Our mission</h2>
            <p className="mt-5 max-w-[54ch] text-xl leading-relaxed">
              To grow our business by delivering quality bakery and
              confectionery products, serving customers with care, and creating
              meaningful employment opportunities. We are committed to continuous
              improvement, responsible business practices, and building lasting
              relationships with our customers and partners.
            </p>
          </div>
          <div>
            <h2 className="text-4xl text-butter sm:text-5xl">Our vision</h2>
            <p className="mt-5 max-w-[54ch] text-xl leading-relaxed">
              To become a trusted food brand from Bangladesh in international
              markets, recognised for dependable quality, great taste, customer
              satisfaction, and long-term partnerships.
            </p>
          </div>
        </div>
      </section>

      <section className="page-wrap py-16 md:py-24">
        <h2 className="text-4xl text-primary sm:text-5xl">How we work</h2>
        <dl className="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-2">
          {approach.map(({ title, text }) => (
            <div key={title}>
              <dt className="font-heading text-2xl font-bold text-primary">
                {title}
              </dt>
              <dd className="mt-2 max-w-[54ch] text-lg leading-relaxed">
                {text}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-butter text-primary">
        <div className="page-wrap grid gap-8 py-16 md:grid-cols-[1fr_1.6fr] md:gap-16 md:py-24">
          <h2 className="text-4xl sm:text-5xl">A message from our CEO</h2>
          <div className="flex max-w-[66ch] flex-col gap-5 text-xl leading-relaxed">
            <p>
              At Talukder Foods, our journey has always been shaped by the trust
              of our customers, the dedication of our people, and a passion for
              making quality bakery and confectionery products. Since 1981, we
              have continued to grow while staying connected to the values on
              which our business was built.
            </p>
            <p>
              As we take the next step towards international markets, we see an
              opportunity to share the taste and experience of Talukder Foods
              with customers around the world. We understand that export
              partnerships are built on more than products alone. They depend on
              consistent quality, clear communication, reliable supply, and a
              strong commitment to customer requirements.
            </p>
            <p>
              Our goal is to work closely with importers, distributors,
              retailers, and business partners to develop relationships based on
              trust and mutual growth. We are committed to listening to market
              needs, improving our products and processes, and exploring
              opportunities for customised products and packaging where our
              capabilities allow.
            </p>
            <p>
              On behalf of the Talukder Foods team, I thank our customers,
              partners, and employees for being part of our journey. We look
              forward to building new relationships and bringing the taste of
              Bangladesh to more markets across the world.
            </p>
            <p className="font-semibold">
              Chief Executive Officer, Talukder Foods
            </p>
          </div>
        </div>
      </section>

      <TradeBand />
    </>
  );
}

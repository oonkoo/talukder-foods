import Image from "next/image";
import { PersonCard } from "@/components/person-card";
import { TradeBand } from "@/components/trade-band";
import { getDictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { ceo, leaderPhotos } from "@/lib/site";

export function AboutPage({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  return (
    <>
      <div className="pattern pattern-under-header bg-butter text-primary">
        <div className="page-wrap grid items-end gap-8 pt-8 sm:pt-12 lg:grid-cols-[1.5fr_1fr]">
          <h1 className="max-w-[14ch] pb-4 text-5xl sm:text-7xl lg:pb-16">
            {t.about.title}
          </h1>
          <Image
            src="/products/family-bread.webp"
            alt={t.about.imageAlt}
            width={683}
            height={1000}
            sizes="260px"
            preload
            className="h-auto w-44 justify-self-center sm:w-60"
          />
        </div>
      </div>

      <section className="page-wrap grid gap-12 py-16 md:py-24 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div>
          <h2 className="text-4xl text-primary sm:text-5xl">
            {t.about.storyTitle}
          </h2>
          <div className="mt-8 flex max-w-[66ch] flex-col gap-5 text-xl leading-relaxed">
            {t.about.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 items-start gap-4 sm:gap-6">
          {t.about.leaders.map(({ name, role }, index) => (
            <PersonCard
              key={name}
              photo={leaderPhotos[index]}
              name={name}
              role={role}
              panel="bg-primary"
            />
          ))}
        </div>
      </section>

      <section className="on-dark pattern bg-primary text-white">
        <div className="page-wrap grid gap-12 py-16 md:grid-cols-2 md:gap-16 md:py-24">
          <div>
            <h2 className="text-4xl text-butter sm:text-5xl">{t.about.missionTitle}</h2>
            <p className="mt-5 max-w-[54ch] text-xl leading-relaxed">
              {t.about.mission}
            </p>
          </div>
          <div>
            <h2 className="text-4xl text-butter sm:text-5xl">{t.about.visionTitle}</h2>
            <p className="mt-5 max-w-[54ch] text-xl leading-relaxed">
              {t.about.vision}
            </p>
          </div>
        </div>
      </section>

      <section className="page-wrap py-16 md:py-24">
        <h2 className="text-4xl text-primary sm:text-5xl">{t.about.approachTitle}</h2>
        <dl className="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-2">
          {t.about.approach.map(({ title, text }) => (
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

      <section className="pattern bg-butter text-primary">
        <div className="page-wrap grid gap-10 py-16 md:grid-cols-[1fr_1.6fr] md:gap-16 md:py-24">
          <PersonCard
            photo={ceo.photo}
            name={t.about.ceoName}
            role={t.about.ceoRole}
            panel="bg-red"
          >
            <p className="mt-3 flex flex-col items-start text-lg font-semibold">
              <a className="py-1.5 hover:underline" href={ceo.phoneHref}>
                {ceo.phone}
              </a>
              <a className="py-1.5 hover:underline" href={`mailto:${ceo.email}`}>
                {ceo.email}
              </a>
            </p>
          </PersonCard>
          <div>
            <h2 className="text-4xl sm:text-5xl">{t.about.ceoTitle}</h2>
            <div className="mt-8 flex max-w-[66ch] flex-col gap-5 text-xl leading-relaxed">
              {t.about.ceo.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <TradeBand lang={lang} />
    </>
  );
}

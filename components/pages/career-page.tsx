import { ApplyLink } from "@/components/apply-link";
import { getDictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { formatSalary, jobGroups } from "@/lib/jobs";
import { applyLinks, site } from "@/lib/site";

export function CareerPage({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  return (
    <>
      <div className="pattern pattern-under-header bg-butter text-primary">
        <div className="page-wrap pt-8 pb-12 sm:pt-12 sm:pb-16">
          <h1 className="text-5xl sm:text-7xl">{t.career.title}</h1>
          <p className="mt-4 max-w-[56ch] text-xl">{t.career.intro}</p>
        </div>
      </div>

      <div className="page-wrap py-16 md:py-24">
        <p className="max-w-[66ch] text-lg text-muted-foreground">
          {t.career.salaryNote}
        </p>
        {jobGroups.map((group) => (
          <section
            key={group.id}
            aria-labelledby={group.id}
            className="mt-14 grid gap-x-16 gap-y-4 lg:grid-cols-[1fr_2.4fr]"
          >
            <h2
              id={group.id}
              className="text-4xl text-primary lg:sticky lg:top-8 lg:self-start"
            >
              {group.title[lang]}
            </h2>
            <ul className="divide-y-2 divide-primary/15 border-t-4 border-primary">
              {group.jobs.map((job) => (
                <li
                  key={job.id}
                  className="grid gap-x-10 gap-y-4 py-7 sm:grid-cols-[1fr_auto]"
                >
                  <div>
                    <h3 className="text-2xl text-primary">{job.title[lang]}</h3>
                    <p className="mt-2 max-w-[54ch] text-lg leading-relaxed">
                      {job.work[lang]}
                    </p>
                    <p className="mt-2 max-w-[54ch] text-lg text-muted-foreground">
                      <span className="font-semibold">{t.career.needs}</span>{" "}
                      {job.needs[lang]}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 sm:flex-col sm:items-end sm:justify-start">
                    <p className="font-heading text-2xl leading-tight font-bold whitespace-nowrap text-primary">
                      {formatSalary(lang, job.salary)}
                    </p>
                    <ApplyLink
                      links={applyLinks(t, job.title[lang])}
                      tone="outline"
                      aria-label={`${t.career.apply}: ${job.title[lang]}`}
                      className="min-h-11 px-5 text-primary"
                    >
                      {t.career.apply}
                    </ApplyLink>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section className="on-dark pattern bg-red text-white">
        <div className="page-wrap grid gap-8 py-16 md:grid-cols-[1.3fr_1fr] md:items-end md:py-24">
          <div>
            <h2 className="text-4xl sm:text-6xl">{t.career.howTitle}</h2>
            <p className="mt-5 max-w-[56ch] text-xl">{t.career.howText}</p>
          </div>
          <div className="flex flex-col gap-3 md:items-end">
            <ApplyLink links={applyLinks(t)} tone="butter">
              {t.career.emailButton}
            </ApplyLink>
            <a
              href={site.phoneHref}
              className="inline-flex min-h-11 items-center justify-center text-lg font-semibold underline underline-offset-4"
            >
              {t.trade.call} {site.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

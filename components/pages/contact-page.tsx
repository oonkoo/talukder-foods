import { ActionLink } from "@/components/action-link";
import { getDictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { enquiryHref, site } from "@/lib/site";

export function ContactPage({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  const details = [
    { label: t.contact.email, value: site.email, href: `mailto:${site.email}` },
    { label: t.contact.phone, value: site.phone, href: site.phoneHref },
    {
      label: t.contact.officePhone,
      value: site.officePhone,
      href: site.officePhoneHref,
    },
    { label: t.contact.address, value: t.fullAddress },
    { label: t.facebook, value: "Talukderbakery", href: site.facebook },
  ];

  return (
    <>
      <div className="pattern pattern-under-header bg-butter text-primary">
        <div className="page-wrap pt-8 pb-12 sm:pt-12 sm:pb-16">
          <h1 className="text-5xl sm:text-7xl">{t.contact.title}</h1>
          <p className="mt-4 max-w-[52ch] text-xl">
            {t.contact.intro}
          </p>
        </div>
      </div>

      <div className="page-wrap grid gap-16 py-16 md:grid-cols-2 md:py-24">
        <section>
          <h2 className="text-4xl text-primary">{t.contact.detailsTitle}</h2>
          <dl className="mt-8 flex flex-col gap-6">
            {details.map(({ label, value, href }) => (
              <div key={label}>
                <dt className="text-lg text-muted-foreground">{label}</dt>
                <dd className="max-w-[26ch] text-xl font-semibold break-words sm:text-2xl">
                  {href ? (
                    <a
                      href={href}
                      className="inline-block py-1 underline decoration-2 underline-offset-4 hover:text-red"
                    >
                      {value}
                    </a>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </section>
        <section>
          <h2 className="text-4xl text-primary">{t.contact.importTitle}</h2>
          <p className="mt-6 text-xl">
            {t.contact.importIntro}
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-xl marker:text-red">
            {t.contact.importList.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <ActionLink href={enquiryHref(t)} className="mt-8">
            {t.enquiry.button}
          </ActionLink>
        </section>
      </div>
    </>
  );
}

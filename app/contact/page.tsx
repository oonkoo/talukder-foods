import type { Metadata } from "next";
import { ActionLink } from "@/components/action-link";
import { enquiryHref, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Talukder Foods in Mirpur, Dhaka, for export, distribution and retail enquiries.",
};

const details = [
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "Phone", value: site.phone, href: site.phoneHref },
  { label: "Address", value: site.address },
  { label: "Facebook", value: "Talukderbakery", href: site.facebook },
];

export default function ContactPage() {
  return (
    <>
      <div className="bg-butter text-primary">
        <div className="page-wrap pt-8 pb-12 sm:pt-12 sm:pb-16">
          <h1 className="text-5xl sm:text-7xl">Talk to us</h1>
          <p className="mt-4 max-w-[52ch] text-xl">
            For export, distribution or retail, email or call our team in Dhaka.
          </p>
        </div>
      </div>

      <div className="page-wrap grid gap-16 py-16 md:grid-cols-2 md:py-24">
        <section>
          <h2 className="text-4xl text-primary">Contact details</h2>
          <dl className="mt-8 flex flex-col gap-6">
            {details.map(({ label, value, href }) => (
              <div key={label}>
                <dt className="text-lg text-muted-foreground">{label}</dt>
                <dd className="text-xl font-semibold break-words sm:text-2xl">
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
          <h2 className="text-4xl text-primary">Planning to import?</h2>
          <p className="mt-6 text-xl">
            Include these in your email so we can give you a useful reply:
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-xl marker:text-red">
            <li>Your company and country</li>
            <li>The products you are interested in</li>
            <li>The quantity you expect to order</li>
            <li>Any packaging or labelling requirements</li>
          </ul>
          <ActionLink href={enquiryHref} className="mt-8">
            Email an export enquiry
          </ActionLink>
        </section>
      </div>
    </>
  );
}

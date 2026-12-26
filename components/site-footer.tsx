import Image from "next/image";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="on-dark bg-primary text-white">
      <div className="page-wrap flex flex-col gap-8 py-12 sm:flex-row sm:items-center sm:justify-between">
        <Image
          src="/logo-on-dark.webp"
          alt="Talukder Foods"
          width={900}
          height={416}
          sizes="180px"
          className="h-auto w-44"
        />
        <address className="flex flex-col gap-1 text-lg not-italic sm:text-right">
          <span>{site.address}</span>
          <a className="py-1 hover:underline" href={site.phoneHref}>
            {site.phone}
          </a>
          <a className="py-1 hover:underline" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <a className="py-1 hover:underline" href={site.facebook}>
            Facebook
          </a>
        </address>
      </div>
    </footer>
  );
}

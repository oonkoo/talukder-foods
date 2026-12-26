import Image from "next/image";
import Link from "next/link";
import { NavLinks } from "./nav-links";

export function SiteHeader() {
  return (
    <header className="bg-butter text-primary">
      <div className="page-wrap flex items-center justify-between gap-4 py-4">
        <Link href="/" aria-label="Talukder Foods home" className="shrink-0">
          <Image
            src="/logo.webp"
            alt="Talukder Foods"
            width={900}
            height={416}
            sizes="160px"
            preload
            className="h-auto w-28 sm:w-40"
          />
        </Link>
        <NavLinks />
      </div>
    </header>
  );
}

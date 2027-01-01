"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavLinks({
  label: navLabel,
  links,
}: {
  label: string;
  links: { href: string; label: string }[];
}) {
  const pathname = usePathname();
  return (
    <nav aria-label={navLabel}>
      <ul className="flex justify-between gap-3 text-lg sm:justify-start font-semibold sm:gap-8">
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className="inline-flex min-h-11 items-center decoration-red decoration-[3px] underline-offset-8 hover:underline aria-[current=page]:underline"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

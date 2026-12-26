import type { Metadata } from "next";

export type Locale = "en" | "bn";

/** English lives at "/about", Bangla at "/bn/about". */
export function localePath(lang: Locale, path: string) {
  if (lang === "en") return path;
  return path === "/" ? "/bn" : `/bn${path}`;
}

/** Tells search engines that each page exists in both languages. */
export function alternates(lang: Locale, path: string): Metadata["alternates"] {
  return {
    canonical: localePath(lang, path),
    languages: {
      en: localePath("en", path),
      bn: localePath("bn", path),
      "x-default": localePath("en", path),
    },
  };
}

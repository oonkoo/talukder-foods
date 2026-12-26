import type { ComponentProps } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const styles = {
  purple: "bg-primary text-white hover:bg-[#5f1487]",
  butter: "bg-butter text-primary hover:bg-white",
  outline: "border-2 border-current hover:bg-primary hover:text-white",
};

export function ActionLink({
  tone = "purple",
  className,
  href,
  ...props
}: Omit<ComponentProps<"a">, "href"> & {
  href: string;
  tone?: keyof typeof styles;
}) {
  const classes = cn(
    "inline-flex min-h-12 items-center justify-center rounded-lg px-6 py-2 text-lg font-semibold transition-colors",
    styles[tone],
    className,
  );
  return href.startsWith("/") ? (
    <Link href={href} className={classes} {...props} />
  ) : (
    <a href={href} className={classes} {...props} />
  );
}

import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { ActionLink } from "./action-link";

/**
 * Opens an application email. With a mouse it goes to Gmail in a new tab,
 * because many computers have no email app set up. On touch screens it opens
 * the phone's own email app. Only one of the two links is ever displayed.
 */
export function ApplyLink({
  links,
  className,
  ...props
}: Omit<ComponentProps<typeof ActionLink>, "href"> & {
  links: { gmail: string; mailto: string };
}) {
  return (
    <>
      <ActionLink
        href={links.gmail}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(className, "hidden pointer-fine:inline-flex")}
        {...props}
      />
      <ActionLink
        href={links.mailto}
        className={cn(className, "pointer-fine:hidden")}
        {...props}
      />
    </>
  );
}

import type { ReactNode } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function PersonCard({
  photo,
  name,
  role,
  panel,
  children,
}: {
  photo: { src: string; width: number; height: number };
  name: string;
  role: string;
  /** Background behind the cut-out portrait. */
  panel: "bg-red" | "bg-primary";
  children?: ReactNode;
}) {
  return (
    <figure className="max-w-sm text-primary">
      <div className={cn("pattern overflow-hidden rounded-lg pt-10 pb-2", panel)}>
        <Image
          {...photo}
          alt={name}
          sizes="(min-width: 768px) 384px, 90vw"
          style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
          className="h-auto w-full object-cover object-top"
        />
      </div>
      <figcaption className="mt-5">
        <p className="font-heading text-2xl leading-tight sm:text-3xl font-extrabold">
          {name}
        </p>
        <p className="text-lg">{role}</p>
        {children}
      </figcaption>
    </figure>
  );
}

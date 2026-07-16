import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Vertical } from "@/lib/content";

export function ServiceCard({ vertical }: { vertical: Vertical }) {
  return (
    <Link
      href={`/services#${vertical.slug}`}
      className="focus-visible:ring-brand group border-border relative flex h-full flex-col justify-between rounded-sm border p-8 transition-colors hover:border-foreground/40 focus-visible:ring-2 focus-visible:outline-none"
    >
      <div>
        <div className="flex items-start justify-between gap-4">
          <span className="text-muted-foreground font-display text-sm">{vertical.number}</span>
          <ArrowUpRight
            aria-hidden
            className="text-muted-foreground h-4 w-4 shrink-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
          />
        </div>
        <h3 className="font-display mt-6 text-2xl leading-tight tracking-tight md:text-[1.7rem]">
          {vertical.name}
        </h3>
        <p className="text-muted-foreground mt-4 text-sm leading-relaxed">{vertical.scope}</p>
      </div>
    </Link>
  );
}

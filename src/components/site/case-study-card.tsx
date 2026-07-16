import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/lib/content";

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <Link
      href={`/case-studies#${study.slug}`}
      className="focus-visible:ring-brand group border-border flex h-full flex-col justify-between rounded-sm border p-8 transition-colors hover:border-foreground/40 focus-visible:ring-2 focus-visible:outline-none"
    >
      <div>
        <p className="text-brand text-xs font-medium tracking-[0.14em] uppercase">{study.industry}</p>
        <h3 className="font-display mt-4 text-2xl leading-tight tracking-tight">{study.title}</h3>
      </div>
      <div className="mt-8 flex items-center gap-1.5 text-sm font-medium">
        Read the engagement
        <ArrowUpRight
          aria-hidden
          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </div>
    </Link>
  );
}

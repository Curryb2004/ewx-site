import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/motion/reveal";

export function CtaBanner({
  title,
  lead,
  href = "/contact",
  cta = "Start a conversation",
}: {
  title: React.ReactNode;
  lead?: string;
  href?: string;
  cta?: string;
}) {
  return (
    <Container>
      <Reveal className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <div>
          <h2 className="font-display max-w-2xl text-balance text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] tracking-tight">
            {title}
          </h2>
          {lead && <p className="text-muted-foreground mt-6 max-w-lg text-lg">{lead}</p>}
        </div>
        <Link
          href={href}
          className="focus-visible:ring-brand group bg-foreground text-background inline-flex shrink-0 items-center gap-2 rounded-sm px-6 py-3.5 text-sm font-medium transition-opacity hover:opacity-85 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          {cta}
          <ArrowUpRight
            aria-hidden
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
      </Reveal>
    </Container>
  );
}

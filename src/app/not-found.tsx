import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/site/container";

export default function NotFound() {
  return (
    <div className="flex min-h-[70svh] items-center pt-24">
      <Container>
        <p className="text-brand text-xs font-medium tracking-[0.14em] uppercase">404</p>
        <h1 className="font-display mt-4 max-w-2xl text-balance text-[clamp(2.25rem,5vw,4rem)] leading-[1.05] tracking-tight">
          This page isn&apos;t part of the practice architecture.
        </h1>
        <p className="text-muted-foreground mt-6 max-w-lg text-lg leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <Link
          href="/"
          className="focus-visible:ring-brand group bg-foreground text-background mt-10 inline-flex items-center gap-2 rounded-sm px-6 py-3.5 text-sm font-medium transition-opacity hover:opacity-85 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          Back to home
          <ArrowUpRight
            aria-hidden
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
      </Container>
    </div>
  );
}

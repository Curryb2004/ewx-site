"use client";

import * as React from "react";
import { Plus, Minus } from "lucide-react";
import type { Vertical } from "@/lib/content";
import { Container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/section";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";

export function ServiceDetail({ vertical, first }: { vertical: Vertical; first?: boolean }) {
  const [open, setOpen] = React.useState(false);

  return (
    <section id={vertical.slug} className={`scroll-mt-24 py-20 md:py-28 ${first ? "" : "border-border border-t"}`}>
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <Eyebrow>Vertical {vertical.number}</Eyebrow>
              <h2 className="font-display text-balance text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1] tracking-tight">
                {vertical.name}
              </h2>
              <p className="text-muted-foreground mt-5 text-base leading-relaxed">{vertical.summary}</p>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <RevealGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {vertical.anchorServices.map((s) => (
                <RevealItem key={s.name} className="border-border rounded-sm border p-6">
                  <h3 className="text-base font-medium tracking-tight">{s.name}</h3>
                  <p className="text-muted-foreground mt-2.5 text-sm leading-relaxed">{s.delivers}</p>
                  <div className="text-muted-foreground mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                    <span>{s.buyer}</span>
                    <span aria-hidden className="bg-brand h-1 w-1 rounded-full" />
                    <span>{s.revenue}</span>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls={`${vertical.slug}-catalogue`}
                className="focus-visible:ring-brand group inline-flex items-center gap-2 rounded-sm text-sm font-medium focus-visible:ring-2 focus-visible:outline-none"
              >
                {open ? (
                  <Minus aria-hidden className="h-3.5 w-3.5" />
                ) : (
                  <Plus aria-hidden className="h-3.5 w-3.5" />
                )}
                {open ? "Hide" : "View"} full {vertical.shortName.toLowerCase()} catalogue
                <span className="text-muted-foreground">({vertical.fullCatalogue.length})</span>
              </button>

              {open && (
                <div
                  id={`${vertical.slug}-catalogue`}
                  className="border-border mt-6 flex flex-wrap gap-2 border-t pt-6"
                >
                  {vertical.fullCatalogue.map((item) => (
                    <span
                      key={item}
                      className="border-border text-foreground/80 rounded-full border px-3 py-1.5 text-xs"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

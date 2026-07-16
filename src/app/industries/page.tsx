import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { Container } from "@/components/site/container";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { CtaBanner } from "@/components/site/cta-banner";
import { industries, verticals } from "@/lib/content";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "EWX advises manufacturing & industrial, financial services, FMCG, energy & metals, real estate, and public sector clients across India's compliance and disclosure calendar.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Built for operational complexity, not generic ESG."
        lead="Manufacturing and financial services carry the deepest sustainability-consulting spend in India — reflecting operational complexity and value-chain exposure. Our practice architecture is built around that reality."
      />

      <Section border className="py-0">
        <Container>
          <div className="divide-border divide-y border-t border-border">
            {industries.map((ind, i) => {
              const relatedVerticals = verticals.filter((v) =>
                ind.relevantVerticals.includes(v.name),
              );
              return (
                <Reveal key={ind.slug} as="div">
                  <div
                    id={ind.slug}
                    className="scroll-mt-24 grid grid-cols-1 gap-8 py-14 md:py-16 lg:grid-cols-12"
                  >
                    <div className="lg:col-span-4">
                      <span className="text-muted-foreground font-display text-sm">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h2 className="font-display mt-3 text-balance text-[clamp(1.75rem,3vw,2.25rem)] leading-[1.1] tracking-tight">
                        {ind.name}
                      </h2>
                    </div>
                    <div className="lg:col-span-8">
                      <p className="text-foreground/80 max-w-2xl text-base leading-relaxed md:text-lg">
                        {ind.description}
                      </p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {relatedVerticals.map((v) => (
                          <Link
                            key={v.slug}
                            href={`/services#${v.slug}`}
                            className="focus-visible:ring-brand border-border text-foreground/80 hover:border-foreground/40 hover:text-foreground rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
                          >
                            {v.shortName}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <RevealGroup className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              {
                stat: "High-single-digit to mid-teens",
                label: "CAGR forecast for India's ESG and sustainability-consulting market through the early 2030s",
              },
              {
                stat: "Top 1,000",
                label: "listed companies in SEBI's BRSR Core reasonable-assurance net from FY2026-27",
              },
              {
                stat: "Asia-Pacific",
                label: "repeatedly cited as the fastest-growing region globally for sustainability consulting",
              },
            ].map((item) => (
              <RevealItem key={item.label} className="border-border border-t pt-6">
                <p className="font-display text-2xl tracking-tight md:text-3xl">{item.stat}</p>
                <p className="text-muted-foreground mt-3 text-sm leading-relaxed">{item.label}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      <Section>
        <CtaBanner
          title="Don't see your industry? The obligations are the same."
          lead="BRSR, CSR and EHS mandates apply by company size and listing status, not sector. If you carry the obligation, we can help."
        />
      </Section>
    </>
  );
}

import type { Metadata } from "next";
import { PageHero } from "@/components/site/page-hero";
import { Section, Eyebrow } from "@/components/site/section";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/motion/reveal";
import { CtaBanner } from "@/components/site/cta-banner";
import { caseStudies } from "@/lib/content";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Representative EWX engagements across CSR programme management, BRSR Core readiness, and industrial safety management systems.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Case Studies"
        title="Representative engagements, anonymised by design."
        lead="Client confidentiality means names are withheld — but the obligations, the approach, and the outcomes are drawn directly from the kind of work EWX delivers."
      />

      <div>
        {caseStudies.map((study, i) => (
          <Section key={study.slug} border={i !== 0} className="py-16 md:py-20" id={study.slug}>
            <Container>
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <Reveal>
                    <Eyebrow>{study.industry}</Eyebrow>
                    <h2 className="font-display text-balance text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.12] tracking-tight">
                      {study.title}
                    </h2>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {study.verticals.map((v) => (
                        <span
                          key={v}
                          className="border-border text-muted-foreground rounded-full border px-3 py-1 text-xs"
                        >
                          {v}
                        </span>
                      ))}
                    </div>
                  </Reveal>
                </div>

                <div className="lg:col-span-8">
                  <Reveal delay={0.05}>
                    <p className="text-muted-foreground text-xs font-medium tracking-[0.14em] uppercase">
                      The challenge
                    </p>
                    <p className="text-foreground/90 mt-3 max-w-2xl text-base leading-relaxed md:text-lg">
                      {study.challenge}
                    </p>
                  </Reveal>

                  <Reveal delay={0.1}>
                    <p className="text-muted-foreground mt-10 text-xs font-medium tracking-[0.14em] uppercase">
                      The approach
                    </p>
                    <ul className="mt-4 flex flex-col gap-3">
                      {study.approach.map((item) => (
                        <li key={item} className="flex gap-3 text-sm leading-relaxed md:text-base">
                          <span aria-hidden className="bg-brand mt-2.5 h-1 w-1 shrink-0 rounded-full" />
                          <span className="text-foreground/85">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </Reveal>

                  <Reveal delay={0.15}>
                    <p className="text-muted-foreground mt-10 text-xs font-medium tracking-[0.14em] uppercase">
                      The outcome
                    </p>
                    <ul className="mt-4 flex flex-col gap-3">
                      {study.outcome.map((item) => (
                        <li key={item} className="flex gap-3 text-sm leading-relaxed md:text-base">
                          <span aria-hidden className="bg-brand mt-2.5 h-1 w-1 shrink-0 rounded-full" />
                          <span className="text-foreground/85">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </div>
              </div>
            </Container>
          </Section>
        ))}
      </div>

      <Section>
        <CtaBanner
          title="Your engagement could read like this next."
          lead="Every case study here started with one obligation on someone's desk."
        />
      </Section>
    </>
  );
}

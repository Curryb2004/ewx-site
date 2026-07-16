import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/site/container";
import { Section, Eyebrow } from "@/components/site/section";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { ServiceCard } from "@/components/site/service-card";
import { PersonaCard } from "@/components/site/persona-card";
import { CaseStudyCard } from "@/components/site/case-study-card";
import { ArticleCard } from "@/components/site/article-card";
import { StatRow } from "@/components/site/stat-row";
import { CtaBanner } from "@/components/site/cta-banner";
import { Hero } from "@/components/site/hero";
import { verticals, personas, caseStudies, insights, firmStats, industries } from "@/lib/content";

export default function Home() {
  return (
    <>
      <Hero />

      {/* Positioning statement */}
      <Section border={false} className="pt-0">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Reveal>
                <Eyebrow>Positioning</Eyebrow>
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <Reveal delay={0.05}>
                <p className="font-display text-balance text-[clamp(1.5rem,3vw,2.5rem)] leading-[1.25] tracking-tight">
                  CSR is the front door — not the ceiling. We productise the full disclosure,
                  deployment and safety lifecycle into one integrated practice, so the relationship
                  that starts with a mandate compounds into every adjacent obligation your business
                  actually carries.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="text-muted-foreground mt-6 max-w-2xl text-base leading-relaxed md:text-lg">
                  Nine practice verticals, one coordinating team. Where the Big Four sell advisory
                  and step back, EWX stays for execution — governed pipelines, audit-ready
                  documentation, and outcomes a board can defend.
                </p>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* Stats */}
      <Section className="pt-0 md:pt-0 lg:pt-0" border={false}>
        <Container>
          <StatRow stats={firmStats} />
        </Container>
      </Section>

      {/* Practice architecture */}
      <Section id="practice-architecture">
        <Container>
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Reveal>
                <Eyebrow>Practice Architecture</Eyebrow>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="font-display max-w-xl text-balance text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-tight">
                  Nine verticals. One integrated advisory.
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <Link
                href="/services"
                className="focus-visible:ring-brand group inline-flex shrink-0 items-center gap-1.5 rounded-sm text-sm font-medium focus-visible:ring-2 focus-visible:outline-none"
              >
                View the full catalogue
                <ArrowUpRight
                  aria-hidden
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </Reveal>
          </div>

          <RevealGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {verticals.map((v) => (
              <RevealItem key={v.slug}>
                <ServiceCard vertical={v} />
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* Who we work with */}
      <Section>
        <Container>
          <div className="mb-14">
            <Reveal>
              <Eyebrow>Who We Work With</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-display max-w-xl text-balance text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-tight">
                Five buyers. Five different problems.
              </h2>
            </Reveal>
          </div>

          <RevealGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {personas.map((p) => (
              <RevealItem key={p.role} className={p.role === "Plant Head" ? "sm:col-span-2 lg:col-span-1" : ""}>
                <PersonaCard persona={p} />
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* Industries preview */}
      <Section>
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Reveal>
                <Eyebrow>Industries</Eyebrow>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="font-display text-balance text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-tight">
                  Built for operational complexity.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <Link
                  href="/industries"
                  className="focus-visible:ring-brand group mt-6 inline-flex items-center gap-1.5 rounded-sm text-sm font-medium focus-visible:ring-2 focus-visible:outline-none"
                >
                  Explore industries
                  <ArrowUpRight
                    aria-hidden
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <RevealGroup className="grid grid-cols-1 gap-px sm:grid-cols-2">
                {industries.map((ind) => (
                  <RevealItem key={ind.slug} className="border-border -mt-px -ml-px border p-6">
                    <h3 className="font-display text-lg tracking-tight">{ind.name}</h3>
                    <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                      {ind.description}
                    </p>
                  </RevealItem>
                ))}
              </RevealGroup>
            </div>
          </div>
        </Container>
      </Section>

      {/* Case studies */}
      <Section>
        <Container>
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Reveal>
                <Eyebrow>Engagements</Eyebrow>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="font-display max-w-xl text-balance text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-tight">
                  Representative work.
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <Link
                href="/case-studies"
                className="focus-visible:ring-brand group inline-flex shrink-0 items-center gap-1.5 rounded-sm text-sm font-medium focus-visible:ring-2 focus-visible:outline-none"
              >
                All case studies
                <ArrowUpRight
                  aria-hidden
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </Reveal>
          </div>

          <RevealGroup className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {caseStudies.map((cs) => (
              <RevealItem key={cs.slug}>
                <CaseStudyCard study={cs} />
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* Insights */}
      <Section>
        <Container>
          <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Reveal>
                <Eyebrow>Insights</Eyebrow>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="font-display max-w-xl text-balance text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-tight">
                  Reading the regulatory calendar.
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <Link
                href="/insights"
                className="focus-visible:ring-brand group inline-flex shrink-0 items-center gap-1.5 rounded-sm text-sm font-medium focus-visible:ring-2 focus-visible:outline-none"
              >
                All insights
                <ArrowUpRight
                  aria-hidden
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </Reveal>
          </div>

          <div>
            {insights.slice(0, 3).map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <CtaBanner
          title="A mandate is the easiest thing to sell against. Let's talk about the one you have."
          lead="Whether it's BRSR Core readiness, a CSR budget you can't deploy fast enough, or a safety audit that's overdue — start with the obligation on your desk."
        />
      </Section>
    </>
  );
}

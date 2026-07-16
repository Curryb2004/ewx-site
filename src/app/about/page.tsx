import type { Metadata } from "next";
import { PageHero } from "@/components/site/page-hero";
import { Section, Eyebrow } from "@/components/site/section";
import { Container } from "@/components/site/container";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { CtaBanner } from "@/components/site/cta-banner";

export const metadata: Metadata = {
  title: "About",
  description:
    "EWX is an integrated sustainability, ESG, energy, water, safety, HR and governance advisory practice — built to out-focus the Big Four on mid-cap and PSU execution.",
};

const gaps = [
  {
    title: "The mid-cap & PSU execution gap",
    body: "The largest advisory firms concentrate on the biggest accounts and on advisory alone. Mid-cap and PSU clients need execution-grade delivery at a workable price point.",
  },
  {
    title: "The regional NGO-ecosystem gap",
    body: "Few advisors can both vet CSR-1 partners and build the capacity of local implementers in specific states — a proximity advantage a focused practice can own.",
  },
  {
    title: "The integration gap",
    body: "CSR, ESG/BRSR, HSE and social/HR obligations land on overlapping teams but are usually sold by separate specialists. One coordinating advisor removes the coordination burden.",
  },
  {
    title: "The proof, not paperwork gap",
    body: "Demand is shifting toward outcome evidence — baselines, SROI, live dashboards — rather than activity counts. That's a differentiator against compliance-only providers.",
  },
];

const principles = [
  {
    title: "Treat CSR as the front door",
    body: "We productise the full CSR lifecycle and use it as the relationship anchor for cross-sell into ESG, HSE, compliance and social advisory.",
  },
  {
    title: "Bias toward mandated, recurring lines",
    body: "BRSR cycles, annual impact assessment, POSH/DEI and ISO 45001 surveillance give predictable, defensible revenue — for us and for your budget planning.",
  },
  {
    title: "Compete on focus, proximity and proof",
    body: "We win the mid-cap and PSU execution gap, build regional NGO ecosystems, and differentiate on outcome evidence rather than paperwork.",
  },
  {
    title: "Solve the deployment-velocity problem",
    body: "For large, multi-state operators, meeting a mandate and still parking unspent funds can coexist. The real work is a governed, deployable project pipeline.",
  },
  {
    title: "Design recurrence in from day one",
    body: "Every engagement is structured as a retainer or annual cycle where possible, so the relationship renews without having to be re-sold.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A boutique that competes on focus, not scale."
        lead="EWX cannot out-scale the largest advisory firms. It can out-focus them — on mid-cap and PSU clients, regional NGO ecosystems, and execution-grade delivery across nine integrated practice verticals."
      />

      <Section border className="pt-0">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Eyebrow>The Thesis</Eyebrow>
              <h2 className="font-display text-balance text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1] tracking-tight">
                India&apos;s compliance floor keeps rising. Execution capacity hasn&apos;t kept pace.
              </h2>
            </div>
            <div className="text-foreground/85 space-y-5 text-base leading-relaxed md:text-lg lg:col-span-7 lg:col-start-6">
              <p>
                CSR moved from &ldquo;comply-or-explain&rdquo; to &ldquo;comply-or-suffer&rdquo; in
                January 2021. SEBI&apos;s BRSR Core reasonable-assurance net widens every year — from
                the top 150 listed companies to the top 1,000 by FY2026-27, with value-chain
                disclosure becoming material for the first time. ISO 45001 and HSE obligations recur
                on statutory and certification cycles that most in-house teams aren&apos;t staffed to
                run alone.
              </p>
              <p>
                The recurring pain we see is rarely willingness to comply — it&apos;s the operational
                machinery to plan, deploy, monitor and document at the standard the law now expects.
                That gap between obligation and execution capacity is where EWX operates.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="mb-14">
            <Reveal>
              <Eyebrow>Why EWX</Eyebrow>
              <h2 className="font-display max-w-xl text-balance text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-tight">
                Four gaps we&apos;re built to occupy.
              </h2>
            </Reveal>
          </div>
          <RevealGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {gaps.map((g) => (
              <RevealItem key={g.title} className="border-border rounded-sm border p-8">
                <h3 className="font-display text-xl tracking-tight">{g.title}</h3>
                <p className="text-muted-foreground mt-3 text-sm leading-relaxed md:text-base">
                  {g.body}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="mb-14">
            <Reveal>
              <Eyebrow>How We Work</Eyebrow>
              <h2 className="font-display max-w-xl text-balance text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-tight">
                Five operating principles.
              </h2>
            </Reveal>
          </div>
          <RevealGroup className="divide-border divide-y border-t border-border">
            {principles.map((p, i) => (
              <RevealItem
                key={p.title}
                className="grid grid-cols-1 gap-4 py-8 sm:grid-cols-12 sm:items-baseline sm:gap-8"
              >
                <span className="font-display text-muted-foreground text-sm sm:col-span-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-xl tracking-tight sm:col-span-4">{p.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed sm:col-span-7 md:text-base">
                  {p.body}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      <Section>
        <Container>
          <Reveal>
            <blockquote className="font-display text-balance text-[clamp(1.75rem,3.5vw,3rem)] leading-[1.2] tracking-tight">
              &ldquo;The Big Four sell advisory and step back. We stay for the deployment, the
              documentation, and the audit that follows.&rdquo;
            </blockquote>
            <p className="text-muted-foreground mt-6 text-sm tracking-[0.1em] uppercase">
              EWX Leadership &amp; Strategy
            </p>
          </Reveal>
        </Container>
      </Section>

      <Section>
        <CtaBanner
          title="Work with an advisor that measures success in renewals, not proposals."
          lead="Every engagement is designed to prove itself in the first cycle and renew in the next."
        />
      </Section>
    </>
  );
}

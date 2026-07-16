import type { Metadata } from "next";
import { PageHero } from "@/components/site/page-hero";
import { ServiceDetail } from "@/components/site/service-detail";
import { Section } from "@/components/site/section";
import { CtaBanner } from "@/components/site/cta-banner";
import { Container } from "@/components/site/container";
import { verticals } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Nine integrated practice verticals — Environment & Sustainability, CSR & Social Impact, Energy, Water, Fire & Life Safety, Electrical Safety, EHS, HR & Governance, and Business Excellence & Certification.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Nine practice verticals. One coordinating advisory."
        lead="Every service on this page derives from the same master architecture — anchor services that generate recurring revenue and cross-sell into the full catalogue below."
      />

      <Section border className="py-0">
        <Container>
          <nav aria-label="Jump to vertical" className="flex flex-wrap gap-2 pb-8">
            {verticals.map((v) => (
              <a
                key={v.slug}
                href={`#${v.slug}`}
                className="focus-visible:ring-brand border-border text-foreground/80 hover:border-foreground/40 hover:text-foreground rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
              >
                {v.number} {v.shortName}
              </a>
            ))}
          </nav>
        </Container>
      </Section>

      <div>
        {verticals.map((v, i) => (
          <ServiceDetail key={v.slug} vertical={v} first={i === 0} />
        ))}
      </div>

      <Section>
        <CtaBanner
          title="Not sure which vertical maps to your obligation?"
          lead="Tell us what's on your desk — BRSR, a CSR deadline, a safety audit — and we'll scope the right engagement."
          cta="Talk to an advisor"
        />
      </Section>
    </>
  );
}

import type { Metadata } from "next";
import { PageHero } from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { Container } from "@/components/site/container";
import { ArticleCard } from "@/components/site/article-card";
import { CtaBanner } from "@/components/site/cta-banner";
import { insights } from "@/lib/content";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "EWX's reading of India's shifting ESG, CSR and EHS regulatory calendar — BRSR Core assurance, unspent CSR accounts, ISO 45001 surveillance, and value-chain data governance.",
};

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Reading the regulatory calendar before it reads you."
        lead="Analysis grounded in the statutes, circulars and standards that actually drive demand — not general commentary."
      />

      <Section border className="pt-0">
        <Container>
          <div>
            {insights.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <CtaBanner
          title="Want this in your inbox before your board meeting?"
          lead="We share regulatory reads as they become material — not on a marketing calendar."
          cta="Get in touch"
        />
      </Section>
    </>
  );
}

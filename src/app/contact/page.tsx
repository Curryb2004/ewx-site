import type { Metadata } from "next";
import { Mail, Clock } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { Section, Eyebrow } from "@/components/site/section";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/motion/reveal";
import { ContactForm } from "@/components/site/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with EWX Sustainability Consulting & Advisory about BRSR readiness, CSR programme management, energy audits, or safety compliance.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Start with the obligation on your desk."
        lead="Whether it's a reporting deadline, an unspent CSR balance, or an overdue safety audit — tell us where you are, and we'll tell you what a scoped engagement looks like."
      />

      <Section border className="pt-0">
        <Container>
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Reveal>
                <Eyebrow>Get in touch</Eyebrow>
                <div className="mt-6 flex flex-col gap-6">
                  <a
                    href="mailto:advisory@ewxadvisory.com"
                    className="focus-visible:ring-brand group flex items-start gap-3 rounded-sm focus-visible:ring-2 focus-visible:outline-none"
                  >
                    <Mail aria-hidden className="text-brand mt-0.5 h-5 w-5 shrink-0" />
                    <span>
                      <span className="block text-sm font-medium">Email</span>
                      <span className="text-muted-foreground group-hover:text-foreground block text-sm transition-colors">
                        advisory@ewxadvisory.com
                      </span>
                    </span>
                  </a>
                  <div className="flex items-start gap-3">
                    <Clock aria-hidden className="text-brand mt-0.5 h-5 w-5 shrink-0" />
                    <span>
                      <span className="block text-sm font-medium">Response time</span>
                      <span className="text-muted-foreground block text-sm">
                        Within two business days
                      </span>
                    </span>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7 lg:col-start-6">
              <Reveal delay={0.05}>
                <ContactForm />
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}

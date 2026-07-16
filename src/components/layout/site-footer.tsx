import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/site/container";
import { verticals } from "@/lib/content";

const EXPLORE_LINKS = [
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/insights", label: "Insights" },
];

const FIRM_LINKS = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteFooter() {
  return (
    <footer className="border-border border-t">
      <Container className="py-20 md:py-28">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-display text-3xl tracking-tight md:text-4xl">
              Let&apos;s build the
              <br />
              case for what&apos;s next.
            </p>
            <Link
              href="/contact"
              className="focus-visible:ring-brand group mt-8 inline-flex items-center gap-1.5 rounded-sm border border-foreground/20 px-5 py-3 text-sm font-medium transition-colors hover:border-foreground focus-visible:ring-2 focus-visible:outline-none"
            >
              Start a conversation
              <ArrowUpRight
                aria-hidden
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          <nav aria-label="Practice areas" className="lg:col-span-4">
            <p className="text-muted-foreground mb-5 text-xs font-medium tracking-[0.14em] uppercase">
              Practice Areas
            </p>
            <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {verticals.map((v) => (
                <li key={v.slug}>
                  <Link
                    href={`/services#${v.slug}`}
                    className="focus-visible:ring-brand text-foreground/80 hover:text-foreground rounded-sm text-sm transition-colors focus-visible:ring-2 focus-visible:outline-none"
                  >
                    {v.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-10 lg:col-span-3">
            <nav aria-label="Site">
              <p className="text-muted-foreground mb-5 text-xs font-medium tracking-[0.14em] uppercase">
                Site
              </p>
              <ul className="flex flex-col gap-2.5">
                {[...EXPLORE_LINKS, ...FIRM_LINKS].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="focus-visible:ring-brand text-foreground/80 hover:text-foreground rounded-sm text-sm transition-colors focus-visible:ring-2 focus-visible:outline-none"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <p className="text-muted-foreground mb-5 text-xs font-medium tracking-[0.14em] uppercase">
                Contact
              </p>
              <a
                href="mailto:advisory@ewxadvisory.com"
                className="focus-visible:ring-brand text-foreground/80 hover:text-foreground rounded-sm text-sm transition-colors focus-visible:ring-2 focus-visible:outline-none"
              >
                advisory@ewxadvisory.com
              </a>
            </div>
          </div>
        </div>

        <div className="border-border mt-20 flex flex-col gap-4 border-t pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-muted-foreground text-xs">
            © {new Date().getFullYear()} EWX Sustainability Consulting &amp; Advisory. All rights reserved.
          </p>
          <p className="text-muted-foreground text-xs">
            Integrated sustainability, ESG, energy, water, safety, HR &amp; governance advisory.
          </p>
        </div>
      </Container>
    </footer>
  );
}

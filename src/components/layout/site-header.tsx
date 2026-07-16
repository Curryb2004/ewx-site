"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/site/container";

const NAV_LINKS = [
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/insights", label: "Insights" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const { scrollY } = useScroll();
  const pathname = usePathname();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  React.useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled || mobileOpen
          ? "bg-background/90 border-border border-b backdrop-blur-md"
          : "border-b border-transparent",
      )}
    >
      <Container className="flex h-18 items-center justify-between md:h-20">
        <Link
          href="/"
          className="focus-visible:ring-brand rounded-sm font-display text-lg font-medium tracking-tight focus-visible:ring-2 focus-visible:outline-none md:text-xl"
        >
          EWX
          <span className="text-muted-foreground ml-2 hidden text-xs font-sans font-normal tracking-[0.1em] uppercase sm:inline">
            Sustainability Consulting &amp; Advisory
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.href} href={link.href} active={pathname === link.href}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center lg:flex">
          <Link
            href="/contact"
            className="focus-visible:ring-brand group inline-flex items-center gap-1.5 rounded-sm border border-foreground/20 px-4 py-2 text-sm font-medium transition-colors hover:border-foreground focus-visible:ring-2 focus-visible:outline-none"
          >
            Start a conversation
            <ArrowUpRight
              aria-hidden
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        <button
          type="button"
          className="focus-visible:ring-brand -mr-2 flex h-10 w-10 items-center justify-center rounded-sm focus-visible:ring-2 focus-visible:outline-none lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X aria-hidden className="h-5 w-5" /> : <Menu aria-hidden className="h-5 w-5" />}
        </button>
      </Container>

      {mobileOpen && (
        <motion.div
          id="mobile-nav"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="bg-background border-border border-b lg:hidden"
        >
          <Container className="flex flex-col gap-1 py-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="focus-visible:ring-brand rounded-sm py-3 font-display text-2xl tracking-tight focus-visible:ring-2 focus-visible:outline-none"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="focus-visible:ring-brand mt-4 inline-flex w-fit items-center gap-1.5 rounded-sm border border-foreground/20 px-4 py-2.5 text-sm font-medium focus-visible:ring-2 focus-visible:outline-none"
            >
              Start a conversation
              <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
            </Link>
          </Container>
        </motion.div>
      )}
    </header>
  );
}

function NavLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "focus-visible:ring-brand group relative py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none",
        active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
      )}
    >
      {children}
      <span
        aria-hidden
        className={cn(
          "bg-brand absolute right-0 -bottom-0.5 left-0 h-px origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100",
          active && "scale-x-100",
        )}
      />
    </Link>
  );
}

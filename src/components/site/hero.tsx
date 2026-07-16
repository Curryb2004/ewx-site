"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { Container } from "@/components/site/container";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduceMotion = useReducedMotion();

  const rise = (delay: number) => ({
    initial: reduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: EASE },
  });

  return (
    <div className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pt-40 pb-16 md:pb-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
          backgroundSize: "clamp(80px, 8vw, 140px) clamp(80px, 8vw, 140px)",
          maskImage: "linear-gradient(to bottom, black, transparent 85%)",
        }}
      />

      <Container>
        <motion.p
          {...rise(0)}
          className="text-brand mb-6 flex items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase"
        >
          <span aria-hidden className="bg-brand inline-block h-1.5 w-1.5 rounded-full" />
          Sustainability, ESG, Energy, Water, EHS &amp; Governance Advisory
        </motion.p>

        <motion.h1
          {...rise(0.08)}
          className="font-display max-w-5xl text-balance text-[clamp(2.75rem,7vw,6.75rem)] leading-[0.98] font-medium tracking-tight"
        >
          Compliance is the mandate.
          <br />
          Execution is the practice.
        </motion.h1>

        <motion.p
          {...rise(0.2)}
          className="text-muted-foreground mt-8 max-w-xl text-lg leading-relaxed md:text-xl"
        >
          EWX is an integrated advisory practice for the obligations that don&apos;t go away —
          BRSR, CSR, energy, water, safety and governance — built for India&apos;s listed companies,
          PSUs and industrial manufacturers.
        </motion.p>

        <motion.div {...rise(0.3)} className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/contact"
            className="focus-visible:ring-brand group bg-foreground text-background inline-flex items-center gap-2 rounded-sm px-6 py-3.5 text-sm font-medium transition-opacity hover:opacity-85 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            Start a conversation
            <ArrowUpRight
              aria-hidden
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
          <Link
            href="/services"
            className="focus-visible:ring-brand group inline-flex items-center gap-2 rounded-sm border border-foreground/20 px-6 py-3.5 text-sm font-medium transition-colors hover:border-foreground focus-visible:ring-2 focus-visible:outline-none"
          >
            View practice areas
          </Link>
        </motion.div>
      </Container>

      <motion.div
        initial={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="text-muted-foreground mt-20 hidden items-center gap-2 text-xs tracking-[0.1em] uppercase md:flex"
      >
        <Container className="flex items-center gap-2">
          <ArrowDown aria-hidden className="h-3.5 w-3.5" />
          Scroll
        </Container>
      </motion.div>
    </div>
  );
}

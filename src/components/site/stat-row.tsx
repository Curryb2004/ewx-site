import { RevealGroup, RevealItem } from "@/components/motion/reveal";

export function StatRow({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <RevealGroup className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-8">
      {stats.map((stat) => (
        <RevealItem key={stat.label} className="border-border border-t pt-6">
          <p className="font-display text-4xl tracking-tight md:text-5xl">{stat.value}</p>
          <p className="text-muted-foreground mt-3 max-w-[22ch] text-sm leading-snug">{stat.label}</p>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}

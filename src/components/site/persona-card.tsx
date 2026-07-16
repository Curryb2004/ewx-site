import type { Persona } from "@/lib/content";

export function PersonaCard({ persona }: { persona: Persona }) {
  return (
    <div className="border-border flex h-full flex-col rounded-sm border p-8">
      <h3 className="font-display text-xl tracking-tight">{persona.role}</h3>
      <p className="text-foreground/80 mt-4 text-sm leading-relaxed">{persona.challenge}</p>
      <div className="border-border mt-6 border-t pt-6">
        <p className="text-brand text-xs font-medium tracking-[0.1em] uppercase">EWX response</p>
        <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{persona.solution}</p>
      </div>
    </div>
  );
}

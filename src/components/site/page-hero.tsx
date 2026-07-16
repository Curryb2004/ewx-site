import { Container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/section";
import { Reveal } from "@/components/motion/reveal";

export function PageHero({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
}) {
  return (
    <div className="pt-40 pb-20 md:pt-48 md:pb-28">
      <Container>
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="font-display max-w-4xl text-balance text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] font-medium tracking-tight">
            {title}
          </h1>
        </Reveal>
        {lead && (
          <Reveal delay={0.1}>
            <p className="text-muted-foreground mt-8 max-w-2xl text-lg leading-relaxed md:text-xl">
              {lead}
            </p>
          </Reveal>
        )}
      </Container>
    </div>
  );
}

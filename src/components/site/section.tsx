import { cn } from "@/lib/utils";

export function Section({
  className,
  children,
  id,
  border = true,
}: {
  className?: string;
  children: React.ReactNode;
  id?: string;
  border?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn("py-24 md:py-32 lg:py-40", border && "border-t border-border", className)}
    >
      {children}
    </section>
  );
}

export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "text-brand mb-4 flex items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase",
        className,
      )}
    >
      <span aria-hidden className="bg-brand inline-block h-1.5 w-1.5 rounded-full" />
      {children}
    </p>
  );
}

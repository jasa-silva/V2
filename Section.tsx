import type { ReactNode } from "react";

export function SectionHeading({ eyebrow, title, intro, center = false }: { eyebrow: string; title: string; intro?: ReactNode; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-3xl" : "max-w-3xl"}>
      <p className="font-display text-sm font-semibold tracking-[0.22em] text-electric">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-[1.08] sm:text-4xl">{title}</h2>
      {intro && <p className="mt-4 text-lg text-muted-foreground">{intro}</p>}
    </div>
  );
}

export function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-navy-deep">
      <div className="relative mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
        <p className="font-display text-sm font-semibold tracking-[0.22em] text-electric">{eyebrow}</p>
        <h1 className="mt-3 font-display text-4xl font-bold uppercase sm:text-6xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{intro}</p>
      </div>
    </section>
  );
}

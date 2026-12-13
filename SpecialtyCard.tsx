import { Brush, Flame, Layers, Wind, Wrench, Zap, Cylinder } from "lucide-react";

const ICONS = { flame: Flame, layers: Layers, pipe: Cylinder, wrench: Wrench, zap: Zap, wind: Wind, brush: Brush } as const;

export function SpecialtyCard({ item, index }: { item: { area: string; role: string; icon: keyof typeof ICONS; text: string }; index: number }) {
  const Icon = ICONS[item.icon];
  return (
    <li className="h-full">
      <article className="group panel card-hover relative flex h-full flex-col overflow-hidden p-6">
        <div className="flex items-center justify-between">
          <div className="flex h-12 w-12 items-center justify-center border border-electric/60 transition-all duration-300 group-hover:bg-electric group-hover:text-primary-foreground group-focus-visible:bg-electric group-focus-visible:text-primary-foreground">
            <Icon className="h-6 w-6 transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110" aria-hidden="true" />
          </div>
        </div>
        <h3 className="mt-5 font-display text-2xl font-bold uppercase leading-none">{item.area}</h3>
        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-periwinkle">{item.role}</p>
        <span className="mt-4 block h-px w-10 bg-electric transition-all duration-500 group-hover:w-full group-focus-visible:w-full" aria-hidden="true" />
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground transition-colors group-hover:text-foreground/90">{item.text}</p>
      </article>
    </li>
  );
}

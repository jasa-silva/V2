import { ArrowUpRight, Plus } from "lucide-react";
import { useId, useState } from "react";
import { whatsappHref } from "@/lib/site";

export function AreaCard({ area, index }: { area: { title: string; image: string; alt: string; detail: string; support: string }; index: number }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <li className="h-full">
      <article data-open={open} className="group relative flex h-full flex-col overflow-hidden border border-white/10 bg-[#0b1019] transition-colors duration-300 hover:border-electric/40 focus-within:border-electric/50">
        <div className="relative aspect-[16/9] overflow-hidden bg-black">
          <img src={area.image} alt={area.alt} loading="lazy" width={1000} height={650} className="h-full w-full object-cover opacity-80 transition-transform duration-700 motion-safe:group-hover:scale-[1.035]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080b12]/70 via-transparent to-transparent" aria-hidden="true" />
          <span className="absolute bottom-0 left-0 h-0.5 w-12 bg-electric transition-all duration-500 group-hover:w-24" aria-hidden="true" />
        </div>
        <div className="flex flex-1 flex-col p-5 sm:p-7">
          <div className="flex items-start justify-between gap-3"><h3 className="font-display text-xl font-bold uppercase sm:text-2xl">{area.title}</h3><span className="mt-1 font-display text-xs font-semibold tracking-[0.2em] text-electric/80">0{index + 1}</span></div>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">{area.detail}</p>
          <div id={id} className={`grid transition-all duration-500 ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
            <div className="overflow-hidden">
              <p className="mt-3 border-l-2 border-primary pl-3 text-sm leading-relaxed text-foreground/90">{area.support}</p>
              <a href={whatsappHref() ?? "#contacto"} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-primary-foreground shadow-glow transition-all hover:-translate-y-0.5 hover:brightness-110">Pedir proposta <ArrowUpRight className="h-4 w-4" /></a>
            </div>
          </div>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={id}
            onClick={() => setOpen((v) => !v)}
            className="mt-auto flex items-center gap-2 self-start pt-5 text-xs font-semibold uppercase tracking-[0.16em] text-primary transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
          >
            <Plus className={`h-4 w-4 text-primary transition-transform duration-300 ${open ? "rotate-45" : ""}`} />
            {open ? "Fechar detalhes" : "Competências nesta área"}
          </button>
        </div>
      </article>
    </li>
  );
}

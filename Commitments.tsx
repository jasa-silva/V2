import { useState } from "react";
import { Handshake, ShieldCheck, Clock3, Target } from "lucide-react";

const ITEMS = [
  { id: "parceria", title: "Parceria sólida e transparente", Icon: Handshake },
  { id: "qualidade", title: "Qualidade e segurança", Icon: ShieldCheck },
  { id: "prazos", title: "Cumprimento de prazos", Icon: Clock3 },
  { id: "resultados", title: "Foco nos resultados do cliente", Icon: Target },
] as const;

export function Commitments() {
  const [active, setActive] = useState<(typeof ITEMS)[number]["id"]>(ITEMS[0].id);
  return (
    <section id="compromisso" aria-labelledby="compromisso-title" className="relative isolate overflow-hidden py-14 sm:py-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_48%,hsl(var(--electric)/0.10),transparent_58%)]" />
        <div className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-linear-to-r from-transparent via-electric/30 to-transparent" />
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center">
          <h2 id="compromisso-title" className="font-display text-3xl font-bold uppercase leading-[1.04] tracking-tight text-white sm:text-4xl lg:text-5xl">
            O que nos define
          </h2>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:mt-14 sm:grid-cols-4 sm:gap-8">
          {ITEMS.map(({ id, title, Icon }) => {
            const on = active === id;
            return (
              <button key={id} type="button" aria-label={title} aria-pressed={on} onClick={() => setActive(id)}
                className="group flex flex-col items-center gap-4 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric focus-visible:ring-offset-4 focus-visible:ring-offset-background">
                <span className={`commitment-orb relative flex h-24 w-24 items-center justify-center rounded-full border transition-all duration-500 sm:h-28 sm:w-28 ${on ? "border-electric/80 bg-electric/10 text-electric shadow-[0_0_38px_hsl(var(--electric)/0.22)]" : "border-white/20 bg-white/[0.035] text-foreground/70 group-hover:border-electric/65 group-hover:bg-electric/[0.07] group-hover:text-electric"}`}>
                  <span aria-hidden="true" className="absolute inset-[6px] rounded-full border border-current/20" />
                  <Icon aria-hidden="true" strokeWidth={1.35} className={`relative h-9 w-9 transition-transform duration-500 sm:h-10 sm:w-10 ${on ? "scale-110" : "group-hover:scale-110"}`} />
                  <span aria-hidden="true" className={`absolute -bottom-1 h-2 w-2 rounded-full bg-electric transition-all duration-500 ${on ? "scale-100 opacity-100" : "scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-100"}`} />
                </span>
                <span className={`max-w-[13rem] font-display text-xs font-semibold uppercase leading-snug tracking-[0.05em] transition-colors duration-300 sm:text-sm ${on ? "text-electric" : "text-foreground/75 group-hover:text-foreground"}`}>{title}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

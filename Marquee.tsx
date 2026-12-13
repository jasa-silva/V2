import { MARQUEE } from "@/lib/site";
import { MaSwoosh } from "./Logo";

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul className={`flex shrink-0 flex-wrap items-center justify-center ${hidden ? "motion-reduce:hidden" : ""}`} aria-hidden={hidden || undefined}>
      {MARQUEE.map((m) => (
        <li key={m} className="flex items-center gap-8 pr-8 font-display text-lg font-bold uppercase tracking-[0.2em] sm:text-xl">
          <span>{m}</span>
          <MaSwoosh className="h-4" />
        </li>
      ))}
    </ul>
  );
}

export function Marquee() {
  return (
    <section aria-label="Áreas em destaque" className="relative border-y border-electric/20 [border-width:0.5px_0] bg-navy-deep/50 backdrop-blur-sm py-4">
      <div className="marquee-mask overflow-hidden">
        <div className="marquee-track flex w-max">
          <Row /><Row hidden /><Row hidden /><Row hidden />
        </div>
      </div>
    </section>
  );
}

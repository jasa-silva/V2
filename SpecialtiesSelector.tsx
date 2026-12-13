import { Brush, ChevronDown, Cylinder, Flame, Layers, Wind, Wrench, Zap } from "lucide-react";
import { useId, useState } from "react";
import { SPECIALTIES } from "@/lib/site";

const ICONS = { flame: Flame, layers: Layers, pipe: Cylinder, wrench: Wrench, zap: Zap, wind: Wind, brush: Brush } as const;

const PHOTOS = {
  flame: { src: "https://ezla.ro/assets/images/ezla_sudura_1779438305566.png", alt: "Soldador a executar uma união de peças de aço numa oficina metalomecânica" },
  layers: { src: "/images/metalo.webp", alt: "Trabalhos de caldeiraria e conformação de componentes metálicos numa oficina metalomecânica" },
  pipe: { src: "https://d64gsuwffb70l.cloudfront.net/69e4c00c6593ddd3c838b301_1776599236898_f87c5ef8.png", alt: "Tubista a ajustar uma união flangeada numa instalação industrial" },
  wrench: { src: "https://cdn-s-www.leprogres.fr/images/3DD59899-035F-4242-BD59-12F6867E07BF/NW_raw/le-groupe-micholet-est-positionne-sur-la-serrurerie-metallerie-la-charpente-metallique-et-les-menuiseries-alu-photo-stephanie-gallo-triouleyre-1731950371.jpg", alt: "Serralheiro a montar uma estrutura metálica numa oficina" },
  zap: { src: "https://ikizlerelektrik.com/uploads/images/hizmetler/bursa-endustriyel-tesis-ve-fabrika-elektrik-bakimi.jpg", alt: "Electricista industrial a verificar um quadro elétrico" },
  wind: { src: "https://industrial.edysgroup.com/assets/images/services/services-thumb-abrasive-blasting-surface.png", alt: "Profissional a executar decapagem abrasiva numa estrutura de aço" },
  brush: { src: "https://framerusercontent.com/images/WHenseKIBbgE3bTj04LKFCtq8Dc.jpg", alt: "Pintor industrial a aplicar revestimento de proteção numa estrutura metálica" },
} as const;

export function SpecialtiesSelector() {
  const [selected, setSelected] = useState(0);
  const id = useId();
  const active = SPECIALTIES[selected] ?? SPECIALTIES[0];
  const photo = PHOTOS[active.icon as keyof typeof PHOTOS];
  const Icon = ICONS[active.icon as keyof typeof ICONS];

  return (
    <div className="mt-8 sm:mt-10">
      <div className="specialties-mobile-list" aria-label="Especialidades técnicas">
        {SPECIALTIES.map((item, index) => {
          const ItemIcon = ICONS[item.icon as keyof typeof ICONS];
          const itemPhoto = PHOTOS[item.icon as keyof typeof PHOTOS];
          const isActive = selected === index;
          return (
            <article key={item.role} className={`specialty-mobile-item ${isActive ? "is-active" : ""}`}>
              <button type="button" className="specialty-mobile-trigger" aria-expanded={isActive} aria-controls={`specialty-mobile-panel-${index}`} onClick={() => setSelected(index)}>
                <span className="specialty-mobile-icon"><ItemIcon aria-hidden="true" /></span>
                <span className="min-w-0 flex-1 text-left">
                  <span className="specialty-mobile-title">{item.area}</span>
                  <span className="specialty-mobile-role">{item.role}</span>
                </span>
                <ChevronDown className="specialty-mobile-chevron" aria-hidden="true" />
              </button>
              {isActive && <div id={`specialty-mobile-panel-${index}`} className="specialty-mobile-panel">
                <div className="specialty-mobile-photo"><img src={itemPhoto.src} alt={itemPhoto.alt} width={1200} height={800} loading="lazy" /></div>
                <div className="specialty-mobile-content">
                  <p>{item.text}</p>
                  <h4>Principais atividades</h4>
                  <ul>{item.tasks.map(task => <li key={task}>{task}</li>)}</ul>
                  <p className="specialty-context"><strong>Contextos de atuação:</strong> {item.contexts}</p>
                </div>
              </div>}
            </article>
          );
        })}
      </div>

      <div className="specialties-desktop">
        <div role="tablist" aria-label="Selecionar especialidade" className="specialties-options">
          {SPECIALTIES.map((item, index) => {
            const OptionIcon = ICONS[item.icon as keyof typeof ICONS];
            return (
              <button key={item.role} id={`${id}-option-${index}`} type="button" role="tab" aria-selected={selected === index} aria-controls={`${id}-panel`} onClick={() => setSelected(index)} className={`specialties-option font-display ${selected === index ? "is-active" : ""}`}>
                <OptionIcon className="h-5 w-5 shrink-0" strokeWidth={1.5} aria-hidden="true" /><span>{item.area}</span>
              </button>
            );
          })}
        </div>
        <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-option-${selected}`} className="specialties-feature mt-5">
          <div className="specialties-feature-photo"><img src={photo.src} alt={photo.alt} width={1472} height={1104} loading="lazy" /></div>
          <div className="specialties-feature-copy" aria-live="polite" aria-atomic="true">
            <div key={active.role} className="specialties-feature-content">
              <Icon className="h-8 w-8 text-electric" strokeWidth={1.25} aria-hidden="true" />
              <h3 className="mt-5 font-display text-3xl font-semibold uppercase leading-tight sm:text-4xl">{active.area}</h3>
              <p className="mt-2 font-display text-sm font-semibold uppercase tracking-[0.16em] text-electric">{active.role}</p>
              <span className="my-6 block h-px w-12 bg-electric" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{active.text}</p>
              <h4 className="mt-6 font-display text-xs font-bold uppercase tracking-[0.18em] text-electric">Principais atividades</h4>
              <ul className="specialty-task-list mt-3">{active.tasks.map(task => <li key={task}>{task}</li>)}</ul>
              <p className="mt-5 text-xs leading-relaxed text-muted-foreground"><strong className="text-foreground">Contextos de atuação:</strong> {active.contexts}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

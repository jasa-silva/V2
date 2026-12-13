import { createFileRoute } from "@tanstack/react-router";
import {
  Anchor, CalendarClock, ClipboardCheck, Eye, FileText, Handshake, HardHat,
  MessageSquare, Plane, Receipt, RefreshCw, Scale, Search, ShieldCheck, Timer, Users, Lock, Ban, X,
} from "lucide-react";
import { useState } from "react";
import type { ReactNode } from "react";
import { SectionHeading } from "@/components/site/Section";
import { Marquee } from "@/components/site/Marquee";
import { AreaCard } from "@/components/site/AreaCard";
import { MeetingCta, ProposalCta, RecruitmentCta, WorkWithUsCta } from "@/components/site/Cta";
import { AREAS, CONTACT_EMAIL, whatsappHref } from "@/lib/site";
import { SpecialtiesSelector } from "@/components/site/SpecialtiesSelector";
import { WorkMap } from "@/components/site/WorkMap";
import { Commitments } from "@/components/site/Commitments";
import { CertificationCard } from "@/components/site/CertificationCard";

const TITLE = "MetalAxis | Soluções em Metalomecânica";
const DESC = "Empresa portuguesa de metalomecânica e apoio à indústria. Reforço externo ágil de profissionais para construção naval, reparação naval, construção civil e estruturas.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "preload", as: "image", href: "/images/hero.webp" }],
  }),
  component: Index,
});

const wrap = "mx-auto max-w-7xl px-4 sm:px-6";

function PhotoBg({ src, darken = true, className = "" }: { src: string; darken?: boolean; className?: string }) {
  return (
    <div className={`photo-window section-photo absolute inset-0 -z-10 overflow-hidden ${className}`} aria-hidden="true">
      <img src={src} alt="" loading="lazy" width={1600} height={900} className="ken-burns photo-parallax industrial-photo absolute inset-x-0 top-0 h-full w-full object-cover" />
      <div className={`section-photo-shade absolute inset-0 ${darken ? "bg-black/50" : ""}`} />
    </div>
  );
}

function IconCard({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className="panel card-hover group h-full p-6">
      <div className="flex h-12 w-12 items-center justify-center border border-electric/60 text-foreground transition-colors group-hover:bg-electric group-hover:text-primary-foreground [&_svg]:h-6 [&_svg]:w-6">{icon}</div>
      <h3 className="mt-5 font-display text-xl font-bold uppercase tracking-wide">{title}</h3>
      <div className="mt-2 text-muted-foreground">{children}</div>
    </div>
  );
}

function SpecialtiesShowcase() {
  return (
    <section id="especialidades" className="specialties-section relative isolate overflow-hidden py-20 sm:py-24">
      <PhotoBg src="/images/reparacao.webp" className="specialties-backdrop" />
      <div className={wrap + " relative z-10"}>
        <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
          <SectionHeading eyebrow="SERVIÇOS E ESPECIALIDADES" title="Especialidades técnicas" intro="Conheça as competências profissionais que disponibilizamos para reforçar as equipas e responder às exigências de cada projeto." />
          <div className="flex flex-wrap gap-4 lg:justify-end"><ProposalCta icon={false} /></div>
        </div>
        <SpecialtiesSelector />
      </div>
    </section>
  );
}


function GuaranteeSection() {
  const items = [
    { title: "Comunicação transparente", text: "Comunicação clara e transparente em todas as fases da colaboração.", detail: "Mantemos o cliente informado, alinhando expectativas, necessidades e evolução do trabalho em cada etapa.", icon: <MessageSquare /> },
    { title: "Conformidade legal", text: "Atuação em conformidade com a legislação aplicável.", detail: "Acompanhamos os requisitos legais e documentais aplicáveis à colaboração e à mobilização dos profissionais.", icon: <Scale /> },
    { title: "Acompanhamento no terreno", text: "Acompanhamento próximo dos profissionais no local de trabalho.", detail: "Mantemos proximidade com as equipas e com o cliente para acompanhar a integração e responder a necessidades operacionais.", icon: <Eye /> },
    { title: "Valores competitivos", text: "Condições competitivas ajustadas a cada projeto.", detail: "Analisamos cada necessidade para apresentar condições adequadas ao âmbito, à duração e aos requisitos do projeto.", icon: <ShieldCheck /> },
  ];
  const [active, setActive] = useState<number | null>(null);
  const selected = active === null ? null : items[active];
  return (
    <section id="garantia" className="guarantee-section py-16 sm:py-20">
      <div className={wrap}>
        <SectionHeading eyebrow="GARANTIA" title="O nosso compromisso" intro="Quatro princípios que orientam a forma como trabalhamos em cada projeto." />
        <div className="guarantee-flow mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" role="group" aria-label="Princípios do nosso compromisso">
          {items.map((item, index) => (
            <button key={item.title} type="button" aria-haspopup="dialog" onClick={() => setActive(index)}
              className="guarantee-card group flex h-full min-h-52 flex-col items-start p-5 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:p-6">
              <span className="flex h-12 w-12 items-center justify-center border border-electric/50 bg-electric/10 text-electric transition-colors group-hover:bg-electric group-hover:text-primary-foreground [&_svg]:h-6 [&_svg]:w-6">{item.icon}</span>
              <span className="mt-5 font-display text-lg font-bold uppercase leading-tight">{item.title}</span>
              <span className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</span>
              <span className="mt-auto flex items-center gap-2 pt-5 font-display text-[11px] font-bold uppercase tracking-[0.16em] text-electric">Explorar princípio <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span></span>
            </button>
          ))}
        </div>
        {selected && (
          <div className="guarantee-modal fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setActive(null)} onKeyDown={(event) => { if (event.key === "Escape") setActive(null); }}>
            <div role="dialog" aria-modal="true" aria-labelledby="guarantee-modal-title" className="relative w-full max-w-xl border border-electric/40 bg-black-textured p-6 shadow-2xl sm:p-8" onClick={(event) => event.stopPropagation()}>
              <button type="button" aria-label="Fechar" onClick={() => setActive(null)} className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center border border-white/15 text-muted-foreground transition-colors hover:border-electric hover:text-electric">
                <X className="h-5 w-5" />
              </button>
              <div className="flex h-12 w-12 items-center justify-center border border-electric/50 bg-electric/10 text-electric [&_svg]:h-6 [&_svg]:w-6">{selected.icon}</div>
              <p className="mt-6 font-display text-xs font-bold uppercase tracking-[0.2em] text-electric">O nosso compromisso em prática</p>
              <h3 id="guarantee-modal-title" className="mt-2 pr-10 font-display text-2xl font-bold uppercase leading-tight sm:text-3xl">{selected.title}</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{selected.detail}</p>
              <button type="button" onClick={() => setActive(null)} className="mt-8 inline-flex min-h-11 items-center border border-electric px-5 font-display text-xs font-bold uppercase tracking-[0.15em] text-electric transition-colors hover:bg-electric hover:text-primary-foreground">Fechar</button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
function Index() {
  return (
    <>
      {/* Hero */}
      <section id="inicio" className="relative isolate overflow-hidden">
        <div className="hero-photo pointer-events-none absolute inset-x-0 top-0 -z-10 overflow-hidden" aria-hidden="true">
          <img src="/images/hero.webp" alt="" width={1600} height={893} fetchPriority="high" className="ken-burns absolute inset-0 h-full w-full object-cover" />
          <div className="hero-photo-shade absolute inset-0" />
        </div>
        <div className={`${wrap} hero-photo-content flex flex-col items-center text-center`}>
          <p className="font-display text-[11px] font-semibold uppercase tracking-[0.34em] text-electric sm:text-xs">EM EXPANSÃO NA EUROPA</p>
          <span aria-hidden="true" className="mt-3 h-px w-16 bg-linear-to-r from-transparent via-electric/70 to-transparent" />
          <h1 className="mt-6 max-w-4xl font-display text-[1.9rem] font-semibold uppercase leading-[1.12] tracking-[0.02em] text-balance sm:text-5xl lg:text-[3.4rem]">
            ENGENHARIA, INDÚSTRIA E <span className="text-electric">SOLUÇÕES METÁLICAS</span> COM EXPERIÊNCIA E PRECISÃO
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-lg">
            Profissionais qualificados e soluções completas em recrutamento, mobilização e gestão para os setores industrial, naval e da construção civil.
          </p>
          <div className="mt-10 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
            <MeetingCta icon={false} />
            <WorkWithUsCta />
          </div>
        </div>
      </section>

      <Marquee />

      {/* 1 Quem Somos */}
      <section id="empresa" className="relative isolate overflow-hidden pt-16 pb-16 sm:pt-24 sm:pb-24">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16`}>
          <div className="min-w-0">
            <p className="font-display text-sm font-semibold tracking-[0.3em] text-electric">QUEM SOMOS</p>
            <h2 className="mt-5 max-w-xl font-display text-4xl font-bold uppercase leading-[1.05] sm:text-5xl">
              Especialização técnica e <span className="text-electric">soluções para a indústria metalomecânica</span>
            </h2>
            <div className="mt-8 h-px w-20 bg-electric/70" aria-hidden="true" />
            <div className="mt-8 max-w-[60ch] space-y-4 text-justify text-base leading-relaxed text-foreground/85 [hyphens:auto] sm:text-lg">
              <p>A MetalAxis é especialista em serviços metalúrgicos, navais e de construção civil, com atuação nos setores da metalomecânica, produção e indústria.</p>
              <p>Selecionamos e mobilizamos profissionais qualificados, acompanhando cada etapa — da seleção à gestão administrativa — para responder às necessidades específicas de cada projeto.</p>
            </div>
            <div className="mt-8"><CertificationCard /></div>
          </div>
          <div className="map-stage min-w-0 px-4 sm:px-0"><WorkMap /></div>
        </div>
      </section>

      <Commitments />

      {/* 2 Áreas */}
      <section id="areas" className="areas-photo relative isolate overflow-hidden border-y border-white/10 bg-black-textured py-20 sm:py-28">
        <PhotoBg src="/images/naval.webp" className="areas-photo-layer" />
        <div className={`${wrap} relative z-10`}>
          <div className="grid gap-6 border-b border-white/10 pb-8 md:grid-cols-[1.15fr_0.85fr] md:items-end">
            <div>
              <p className="font-display text-xs font-semibold tracking-[0.3em] text-electric">ONDE ATUAMOS</p>
              <h2 className="mt-4 max-w-2xl font-display text-4xl font-bold uppercase leading-[1.02] sm:text-6xl">Experiência em diferentes <span className="text-electric">setores</span></h2>
            </div>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">Acompanhamos projetos em contextos exigentes, disponibilizando profissionais especializados e reforço técnico ajustado a cada realidade.</p>
          </div>
          <ul className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 xl:gap-6">
            {AREAS.map((a, idx) => <AreaCard key={a.title} area={a} index={idx} />)}
          </ul>
          <div className="mt-8 flex flex-col gap-2 border-l-2 border-electric/70 bg-white/[0.025] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.16em]">Profissionais para diferentes necessidades</p>
            <p className="text-sm text-muted-foreground">Soluções ajustadas a cada projeto.</p>
          </div>
        </div>
      </section>

      {/* 3 Reforço */}
      <section id="reforco" className="reinforcement-section relative isolate overflow-hidden border-y border-white/10 bg-black-textured pt-16 pb-10 sm:pt-20 sm:pb-12">
        <div className={`${wrap} relative`}>
          <div className="grid gap-6 md:grid-cols-[1fr_0.8fr] md:items-end">
            <div>
              <p className="font-display text-xs font-semibold tracking-[0.3em] text-electric">REFORÇO EXTERNO</p>
              <h2 className="mt-4 max-w-2xl font-display text-4xl font-bold uppercase leading-[1.02] sm:text-6xl">Capacidade técnica <span className="text-electric">quando precisa</span></h2>
            </div>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">Reforçamos as equipas do cliente com profissionais selecionados para as exigências concretas de cada obra, com mobilização e acompanhamento assegurados pela MetalAxis.</p>
          </div>
          <div className="mt-12 grid border-y border-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { n: "01", t: "Reforço especializado", d: "Profissionais qualificados para responder a necessidades técnicas e picos de atividade.", i: <Users /> },
              { n: "02", t: "Mobilização coordenada", d: "Planeamento de entradas e mobilização típica em 48 a 72 horas, conforme disponibilidade e requisitos.", i: <Timer /> },
              { n: "03", t: "Gestão administrativa", d: "Acompanhamento documental e administrativo dos profissionais mobilizados.", i: <FileText /> },
              { n: "04", t: "Continuidade operacional", d: "Ajustes e substituição de profissionais quando necessário, de acordo com o enquadramento acordado.", i: <RefreshCw /> },
            ].map((item) => (
              <details key={item.n} className="reinforcement-step group border-b border-white/10 px-5 py-6 transition-all duration-300 open:bg-white/[0.035] sm:odd:border-r sm:odd:border-white/10 lg:border-b-0 lg:border-r lg:px-6 lg:last:border-r-0">
                <summary className="flex min-h-36 cursor-pointer list-none flex-col justify-between gap-5 outline-none marker:hidden focus-visible:ring-2 focus-visible:ring-electric">
                  <span className="flex items-center justify-between">
                    <span className="font-display text-3xl font-semibold text-electric/80">{item.n}</span>
                    <span className="text-electric transition-transform duration-300 group-open:rotate-12 [&_svg]:h-6 [&_svg]:w-6">{item.i}</span>
                  </span>
                  <span className="flex items-center justify-between gap-3">
                    <span className="font-display text-lg font-bold uppercase leading-tight tracking-wide">{item.t}</span>
                    <span className="text-xl text-electric transition-transform duration-300 group-open:rotate-45" aria-hidden="true">+</span>
                  </span>
                </summary>
                <p className="mt-4 border-t border-electric/25 pt-4 text-sm leading-relaxed text-muted-foreground">{item.d}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 4 Recrutamento */}
      <section id="recrutamento" className="recruitment-photo relative isolate overflow-hidden bg-black-textured py-20 sm:py-28">
        <PhotoBg src="/images/civil.webp" />
        <div className={`${wrap} relative`}>
          <div className="max-w-3xl">
            <p className="font-display text-xs font-semibold tracking-[0.3em] text-electric">RECRUTAMENTO E SELEÇÃO</p>
            <h2 className="mt-4 font-display text-4xl font-bold uppercase leading-[1.02] sm:text-6xl">Do perfil certo à <span className="text-electric">integração em obra</span></h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">Um processo estruturado para aproximar as necessidades do projeto das competências e da experiência de cada profissional.</p>
          </div>
          <ol className="relative mt-12 grid gap-8 border-l border-electric/40 pl-7 md:grid-cols-3 md:gap-8 md:border-l-0 md:border-t md:pl-0">
            {[
              { n: "01", t: "Levantamento do perfil", i: <Search />, d: "Analisamos a função, as competências técnicas, a experiência e as condições previstas para o projeto." },
              { n: "02", t: "Avaliação técnica", i: <ClipboardCheck />, d: "Verificamos o percurso profissional e a adequação do candidato aos requisitos definidos." },
              { n: "03", t: "Seleção e mobilização", i: <HardHat />, d: "Apresentamos o perfil selecionado e coordenamos os passos necessários à sua entrada em obra." },
            ].map((step) => (
              <li key={step.n} className="recruitment-step relative md:pt-7">
                
                <div className="flex items-center gap-3 text-electric [&_svg]:h-5 [&_svg]:w-5">
                  {step.i}<span className="font-display text-xs font-semibold tracking-[0.22em]">ETAPA {step.n}</span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold uppercase">{step.t}</h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">{step.d}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">Cada necessidade é analisada de acordo com os requisitos e o calendário do projeto.</p>
            <span className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-electric">Critério técnico · Rigor · Acompanhamento</span>
          </div>
        </div>
      </section>

      {/* 5 Garantia */}
      <GuaranteeSection />

      {/* Especialidades técnicas */}
      <SpecialtiesShowcase />

      {/* 9 Próximos passos / contacto */}
      <section id="contacto" className="py-20 sm:py-24">
        <div className={`${wrap} relative`}>
          <SectionHeading eyebrow="PRÓXIMOS PASSOS" title="Início da colaboração" intro="Juntos construímos uma parceria de sucesso. Escolha o caminho certo para si." />
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <div className="panel card-hover flex flex-col p-8">
              <Handshake className="h-8 w-8 text-electric" />
              <h3 className="mt-4 font-display text-3xl font-bold uppercase">Empresas</h3>
              <p className="mt-2 flex-1 text-muted-foreground">Precisa de reforçar a sua equipa? Descreva o seu projeto e receba uma proposta.</p>
              <div className="mt-6 flex flex-wrap items-center gap-4"><ProposalCta /></div>
            </div>
            <div className="panel card-hover flex flex-col p-8">
              <HardHat className="h-8 w-8 text-periwinkle" />
              <h3 className="mt-4 font-display text-3xl font-bold uppercase">Faça parte da nossa equipa</h3>
              <p className="mt-2 flex-1 text-muted-foreground">Soldador, caldeireiro, tubista, serralheiro, electricista, pintor industrial ou decapador? Envie a sua candidatura com CV.</p>
              <div className="mt-6 flex flex-wrap items-center gap-4"><RecruitmentCta /></div>
            </div>
          </div>
        </div>
      </section>

      <a
        href={whatsappHref() ?? "#"}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar a MetalAxis pelo WhatsApp"
        title="Fale connosco pelo WhatsApp"
        className="fixed bottom-5 right-5 z-[90] flex h-14 w-14 items-center justify-center bg-transparent text-white drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)] transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:bottom-7 sm:right-7 sm:h-16 sm:w-16"
      >
        <svg viewBox="0 0 32 32" className="h-9 w-9 sm:h-10 sm:w-10" aria-hidden="true">
          <path fill="currentColor" d="M16 2.5a13.2 13.2 0 0 0-11.3 20L3 29l6.7-1.7A13.2 13.2 0 1 0 16 2.5Z" />
          <path fill="#25D366" d="M16 4.7a11 11 0 0 0-9.4 16.7l.4.7-1 3.7 3.8-1 .7.4A11 11 0 1 0 16 4.7Z" />
          <path fill="#fff" d="M23 19.2c-.4-.2-2.1-1-2.5-1.1-.3-.1-.6-.2-.8.2-.3.4-.9 1.1-1.1 1.3-.2.2-.4.3-.8.1-.4-.2-1.5-.6-2.9-1.8-1.1-1-1.8-2.1-2-2.5-.2-.4 0-.6.2-.8l.6-.7c.2-.2.2-.4.3-.6.1-.2 0-.5 0-.6-.1-.2-.8-1.9-1.1-2.6-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.4-1.2 1.2-1.2 2.9s1.2 3.3 1.4 3.5c.2.2 2.4 3.7 5.8 5.1.8.4 1.5.6 2 .7.8.3 1.6.2 2.2.1.7-.1 2.1-.9 2.4-1.7.3-.8.3-1.5.2-1.7-.1-.2-.3-.3-.7-.5Z" />
        </svg>
      </a>
    </>
  );
}

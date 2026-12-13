import { CalendarDays, Mail, MessageCircle, Settings } from "lucide-react";
import { MEETING_WHATSAPP_TEXT, WHATSAPP_NUMBER, whatsappHref } from "@/lib/site";
import { RecruitmentDialog } from "./RecruitmentDialog";

const base = "inline-flex items-center justify-center gap-2 font-display font-bold uppercase tracking-[0.14em] transition-all";
const soft = "inline-flex items-center justify-center gap-2 rounded-md font-display font-semibold uppercase tracking-[0.12em] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric";

type CtaProps = { size?: "sm" | "lg"; icon?: boolean; solid?: boolean };

export function ProposalCta({ size = "lg", icon = false, solid = false }: CtaProps) {
  const href = whatsappHref();
  const pad = size === "lg" ? "px-7 py-4 text-lg" : "px-4 py-2 text-sm";
  const tone = solid ? "btn-solid" : "bg-primary text-primary-foreground shadow-glow hover:-translate-y-0.5 hover:brightness-110";
  if (!href) {
    return (
      <span className="inline-flex flex-col items-start gap-1">
        <span role="link" aria-disabled="true" title="Número WhatsApp por configurar" className={`${base} ${pad} cursor-not-allowed border border-dashed border-electric/70 bg-primary/25 text-foreground/80`}>
          {icon && <MessageCircle className="h-5 w-5" />} Solicitar proposta
        </span>
        {size === "lg" && <span className="flex items-center gap-1.5 text-xs text-muted-foreground"><Settings className="h-3.5 w-3.5" />WhatsApp por configurar: número ainda não fornecido</span>}
      </span>
    );
  }
  return <a href={href} target="_blank" rel="noopener noreferrer" aria-label="Solicitar proposta por WhatsApp (abre numa nova janela)" className={`${base} ${pad} ${tone}`}>{icon && <MessageCircle className="h-5 w-5" />} Solicitar proposta</a>;
}

export function RecruitmentCta({ size = "lg", icon = true, solid = false }: CtaProps) {
  const pad = size === "lg" ? "px-7 py-4 text-lg" : "px-4 py-2 text-sm";
  const tone = solid ? "border border-border bg-transparent hover:border-electric hover:text-electric" : "border border-foreground/60 bg-background/40 backdrop-blur-sm hover:-translate-y-0.5 hover:border-electric hover:text-electric";
  return <RecruitmentDialog label="Recrutamento" className={`${base} ${pad} ${tone}`} icon={icon}/>;
}

export function MeetingCta({ size = "md", icon = true, solid = false }: { size?: "sm" | "md"; icon?: boolean; solid?: boolean }) {
  const href = whatsappHref(WHATSAPP_NUMBER, MEETING_WHATSAPP_TEXT);
  if (!href) return null;
  const pad = size === "md" ? "px-6 py-3 text-sm" : "px-4 py-2 text-xs";
  const tone = "bg-primary text-primary-foreground shadow-[0_8px_24px_-12px_var(--electric)] hover:brightness-110";
  return <a href={href} target="_blank" rel="noopener noreferrer" aria-label="Agendar reunião por WhatsApp (abre numa nova janela)" className={`${soft} ${pad} ${tone}`}>{icon && <CalendarDays className="h-4 w-4" />} Agendar reunião</a>;
}

export function HeroProposalCta() {
  const href = whatsappHref();
  if (!href) return null;
  return <a href={href} target="_blank" rel="noopener noreferrer" aria-label="Solicitar proposta por WhatsApp (abre numa nova janela)" className={`${soft} px-6 py-3 text-sm bg-primary text-primary-foreground shadow-[0_8px_24px_-12px_var(--electric)] hover:brightness-110`}>Solicitar proposta</a>;
}

export function WorkWithUsCta() {
  return <RecruitmentDialog label="Quero trabalhar na Metal Áxis" className={`${soft} px-6 py-3 text-sm border border-foreground/40 bg-transparent text-foreground hover:border-electric hover:text-electric`} icon={false}/>;
}

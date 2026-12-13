import { Mail, MapPin, Phone } from "lucide-react";
import { CONTACT_EMAIL, NAV, WHATSAPP_DISPLAY, whatsappHref } from "@/lib/site";
import { Logo } from "./Logo";
import { WorkWithUsCta } from "./Cta";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black-textured">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.15fr_1fr_1.15fr] md:gap-12 lg:py-14">
        <div className="flex flex-col items-start">
          <Logo variant="header" className="h-12 opacity-80 sm:h-14" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Empresa portuguesa de metalomecânica e apoio à indústria, sediada em Portugal.
          </p>
        </div>

        <nav aria-label="Navegação do rodapé">
          <h2 className="font-display text-sm font-semibold tracking-[0.18em] text-periwinkle">NAVEGAÇÃO</h2>
          <ul className="mt-5 grid grid-cols-2 gap-x-5 gap-y-3 text-sm">
            {NAV.filter((n) => n.href !== "/#inicio").map((n) => (
              <li key={n.href}>
                <a href={n.href} className="text-muted-foreground transition-colors hover:text-electric">{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-sm font-semibold tracking-[0.18em] text-periwinkle">CONTACTOS</h2>
          <ul className="mt-5 grid gap-4 text-sm">
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-electric" aria-hidden="true" />
              <a href={`mailto:${CONTACT_EMAIL}`} className="break-all font-medium text-foreground transition-colors hover:text-electric">{CONTACT_EMAIL}</a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-electric" aria-hidden="true" />
              <address className="not-italic leading-relaxed text-muted-foreground">Rua Coração de Jesus, B4 5, 2.º Esq.<br />3510-013 Viseu, Portugal</address>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-electric" aria-hidden="true" />
              <a href={whatsappHref() ?? "#"} target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-colors hover:text-electric">{WHATSAPP_DISPLAY} · WhatsApp</a>
            </li>
          </ul>
          <div className="mt-5 flex flex-col items-start gap-3">
            <WorkWithUsCta />
          </div>
        </div>
      </div>
      <p className="bg-black-textured px-4 py-4 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} MetalAxis · Soluções em Metalomecânica</p>
    </footer>
  );
}

import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { NAV } from "@/lib/site";
import { Logo } from "./Logo";
import { MeetingCta, ProposalCta, RecruitmentCta } from "./Cta";

export function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    lastScrollY.current = window.scrollY;
    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;
      if (open || currentY <= 24) setHidden(false);
      else if (delta > 6) setHidden(true);
      else if (delta < -6) setHidden(false);
      lastScrollY.current = currentY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [open]);

  return (
    <header className={`sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md transition-transform duration-300 ease-in-out ${hidden ? "-translate-y-full" : "translate-y-0"}`}>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground">
        Saltar para o conteúdo
      </a>
      <div className="h-1 band-top" />
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-1 px-3 sm:gap-3 sm:px-5">
        <div className="flex min-w-0 shrink items-center gap-1.5 sm:gap-2">
          <Link to="/" aria-label="MetalAxis, início" onClick={() => setOpen(false)} className="shrink-0">
            <Logo variant="header" />
          </Link>
          <span className="flex min-w-0 items-center border-l border-border pl-1.5 sm:pl-2">
            <span className="max-w-[132px] truncate font-display text-[10px] font-semibold uppercase tracking-[0.045em] text-white sm:max-w-[170px] sm:text-xs xl:max-w-[155px]">
              Soluções em Metalomecânica
            </span>
          </span>
        </div>
        <nav aria-label="Navegação principal" className="hidden min-w-0 flex-1 xl:block">
          <ul className="flex items-center justify-end gap-2 whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.035em] 2xl:gap-3 2xl:text-[11px]">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="relative text-white transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-electric after:transition-all hover:text-electric hover:after:w-full">{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden shrink-0 items-center xl:flex">
          <MeetingCta size="sm" icon={false} solid />
        </div>
        <button
          type="button"
          className="min-h-11 min-w-11 shrink-0 p-2 text-white xl:hidden"
          aria-expanded={open}
          aria-controls="menu-movel"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <nav id="menu-movel" aria-label="Navegação móvel" className="border-t border-border bg-background xl:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col px-4 py-3 sm:px-6">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} onClick={() => setOpen(false)} className="block py-2.5 text-base uppercase tracking-[0.08em] text-white">{n.label}</a>
              </li>
            ))}
            <li className="mt-3 grid grid-cols-2 gap-2">
              <RecruitmentCta size="sm" icon={false} solid />
              <ProposalCta size="sm" icon={false} solid />
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

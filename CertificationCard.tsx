import { useState } from "react";
import { ArrowLeft, BadgeCheck, FileText, X } from "lucide-react";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { IMPIC_CERTIFICATE as C } from "@/lib/site";
import { PdfViewer } from "@/components/site/PdfViewer";

/** Caixa discreta com o nº IMPIC; abre um modal e, a pedido, o PDF original dentro do próprio site. */
export function CertificationCard() {
  const [open, setOpen] = useState(false);
  const [viewing, setViewing] = useState(false);
  return (
    <Dialog open={open} onOpenChange={(o) => { setOpen(o); if (!o) setViewing(false); }}>
      <DialogTrigger asChild>
        <button type="button" className="group inline-flex items-center gap-2.5 border border-foreground/10 border-l-[2px] border-l-electric/70 bg-foreground/[0.03] py-2 pl-3 pr-4 text-left outline-hidden transition-colors hover:border-foreground/25 hover:bg-foreground/[0.06] focus-visible:ring-2 focus-visible:ring-electric" aria-label={`Certificação IMPIC ${C.number}: ver detalhes`}>
          <BadgeCheck className="h-4 w-4 shrink-0 text-electric" style={{ stroke: "var(--electric)" }} strokeWidth={1.5} aria-hidden="true" />
          <span className="min-w-0">
            <span className="block text-[9px] font-medium uppercase tracking-[0.2em] text-foreground/50">Certificação IMPIC</span>
            <span className="block font-display text-base font-semibold tracking-[0.08em] text-foreground/90">{C.number}</span>
          </span>
        </button>
      </DialogTrigger>
      <DialogContent className={`flex w-[calc(100%-1.5rem)] max-h-[92dvh] flex-col gap-0 overflow-hidden rounded-none border-foreground/15 bg-cert-panel p-0 text-foreground sm:rounded-none [&>button:last-child]:hidden ${viewing ? "h-[92dvh] max-w-4xl" : "max-w-sm"}`}>
        <div className="flex items-center gap-3 border-b border-foreground/10 px-5 py-4">
          {viewing && (
            <button type="button" onClick={() => setViewing(false)} className="-ml-1 rounded-sm p-1 text-foreground/70 outline-hidden hover:text-foreground focus-visible:ring-2 focus-visible:ring-electric" aria-label="Voltar">
              <ArrowLeft className="h-5 w-5" />
            </button>
          )}
          <div className="min-w-0 flex-1">
            <DialogTitle className="font-display text-base font-bold uppercase tracking-[0.12em]">Certificação IMPIC</DialogTitle>
            <DialogDescription className="text-sm text-foreground/70">Nº {C.number}</DialogDescription>
          </div>
          <DialogClose className="rounded-sm p-1 text-foreground/70 outline-hidden hover:text-foreground focus-visible:ring-2 focus-visible:ring-electric" aria-label="Fechar">
            <X className="h-5 w-5" />
          </DialogClose>
        </div>
        {viewing ? (
          <div className="min-h-0 flex-1 overflow-auto bg-black">
            <PdfViewer url={C.pdfUrl} title={`Certificado IMPIC ${C.number}`} />
          </div>
        ) : (
          <div className="px-5 py-4">
            <button type="button" onClick={() => setViewing(true)} disabled={!C.pdfUrl} className="inline-flex items-center gap-1.5 rounded-sm border border-electric/45 bg-electric/10 px-3 py-1.5 text-xs font-medium tracking-wide text-electric outline-hidden transition-colors hover:bg-electric/20 focus-visible:ring-2 focus-visible:ring-electric disabled:opacity-40">
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />Ver documento
            </button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

import type { ReactNode } from "react";
import { CONTACT_EMAIL } from "@/lib/site";

export const inputCls =
  "w-full border border-input bg-navy-deep px-3 py-2.5 text-foreground placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring aria-[invalid=true]:border-destructive";

export function Field({ id, label, required, error, children }: { id: string; label: string; required?: boolean; error?: string | undefined; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}{required && <span className="text-electric" aria-hidden="true"> *</span>}
      </label>
      {children}
      {error && <p id={`${id}-erro`} className="text-sm text-destructive" role="alert">{error}</p>}
    </div>
  );
}

export function NotConnectedNotice({ channel = "email" }: { channel?: "email" | "whatsapp" }) {
  if (channel === "whatsapp") return (
    <p className="border-l-2 border-periwinkle bg-secondary px-4 py-3 text-sm text-muted-foreground">
      Ao validar, preparamos uma mensagem de WhatsApp com os seus dados para a Metal Áxis. Só é enviada quando a confirmar no WhatsApp.
    </p>
  );
  return (
    <p className="border-l-2 border-periwinkle bg-secondary px-4 py-3 text-sm text-muted-foreground">
      O envio online deste formulário ainda não está ativo. Ao validar, preparamos uma mensagem para enviar a partir do seu email para <strong className="text-foreground">{CONTACT_EMAIL}</strong>.
    </p>
  );
}

export function ReadyPanel({ href, extra, onBack, channel = "email" }: { href: string; extra?: ReactNode; onBack: () => void; channel?: "email" | "whatsapp" }) {
  const wa = channel === "whatsapp";
  return (
    <div className="panel p-6 sm:p-8" role="status" aria-live="polite">
      <h2 className="font-display text-2xl font-bold uppercase">Dados validados, ainda não enviados</h2>
      <p className="mt-3 text-muted-foreground">
        {wa ? "Nada foi transmitido ainda. Para concluir, abra a conversa no WhatsApp com a mensagem já preenchida e envie-a à Metal Áxis." : `O envio automático não está configurado, por isso nada foi transmitido. Para concluir, abra a mensagem já preenchida no seu programa de email e envie-a para ${CONTACT_EMAIL}.`}
      </p>
      {extra}
      <div className="mt-6 flex flex-wrap gap-3">
        <a href={href} {...(wa ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="bg-primary px-5 py-3 font-semibold text-primary-foreground hover:opacity-90">{wa ? "Abrir no WhatsApp" : "Abrir mensagem de email"}</a>
        <button type="button" onClick={onBack} className="border border-border px-5 py-3 font-semibold hover:border-electric">Editar dados</button>
      </div>
    </div>
  );
}

export function fieldErrors(issues: { path: PropertyKey[]; message: string }[]): Record<string, string> {
  const out: Record<string, string> = {};
  for (const i of issues) {
    const k = String(i.path[0] ?? "");
    if (!out[k]) out[k] = i.message;
  }
  return out;
}

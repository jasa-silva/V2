import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Field, NotConnectedNotice, ReadyPanel, fieldErrors, inputCls } from "@/components/site/FormBits";
import { PageHero } from "@/components/site/PageHero";
import { proposalSchema, proposalWhatsappHref } from "@/lib/forms";
import { AREAS, PROFESSIONS } from "@/lib/site";

const TITLE = "Solicitar proposta | MetalAxis";
const DESC = "Peça uma proposta à MetalAxis para reforço de mão de obra especializada em metalomecânica, construção e reparação naval e construção civil.";

export const Route = createFileRoute("/solicitar-proposta")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProposalPage,
});

function ProposalPage() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [href, setHref] = useState<string | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const r = proposalSchema.safeParse({
      company: fd.get("company") ?? "",
      name: fd.get("name") ?? "",
      email: fd.get("email") ?? "",
      phone: fd.get("phone") ?? "",
      area: fd.get("area") ?? "",
      professions: fd.getAll("professions"),
      quantity: fd.get("quantity") ?? "",
      location: fd.get("location") ?? "",
      message: fd.get("message") ?? "",
      consent: fd.get("consent") === "on",
    });
    if (!r.success) {
      const errs = fieldErrors(r.error.issues);
      setErrors(errs);
      const first = Object.keys(errs)[0];
      if (first) document.getElementById(first === "professions" ? "prof-0" : first)?.focus();
      return;
    }
    setErrors({});
    setHref(proposalWhatsappHref(r.data));

  }

  const err = (k: string) => errors[k];
  const aria = (k: string) => (err(k) ? { "aria-invalid": true as const, "aria-describedby": `${k}-erro` } : {});

  return (
    <>
      <PageHero eyebrow="EMPRESAS" title="Solicitar proposta" intro="Descreva as suas necessidades de reforço técnico. Os valores e condições específicas são apresentados em proposta formal." />
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        {href ? (
          <ReadyPanel channel="whatsapp" href={href} onBack={() => setHref(null)} />
        ) : (
          <form noValidate onSubmit={onSubmit} className="panel grid gap-5 p-6 sm:grid-cols-2 sm:p-8">
            <div className="sm:col-span-2"><NotConnectedNotice channel="whatsapp" /></div>
            <Field id="company" label="Empresa" required error={err("company")}><input id="company" name="company" autoComplete="organization" className={inputCls} {...aria("company")} /></Field>
            <Field id="name" label="Nome do responsável" required error={err("name")}><input id="name" name="name" autoComplete="name" className={inputCls} {...aria("name")} /></Field>
            <Field id="email" label="Email" required error={err("email")}><input id="email" name="email" type="email" autoComplete="email" className={inputCls} {...aria("email")} /></Field>
            <Field id="phone" label="Telefone" error={err("phone")}><input id="phone" name="phone" type="tel" autoComplete="tel" className={inputCls} {...aria("phone")} /></Field>
            <Field id="area" label="Área de atividade" required error={err("area")}>
              <select id="area" name="area" defaultValue="" className={inputCls} {...aria("area")}>
                <option value="" disabled>Selecione…</option>
                {AREAS.map((a) => <option key={a.title}>{a.title}</option>)}
                <option>Outra</option>
              </select>
            </Field>
            <Field id="quantity" label="Número estimado de profissionais" error={err("quantity")}><input id="quantity" name="quantity" className={inputCls} /></Field>
            <fieldset className="sm:col-span-2" aria-describedby={err("professions") ? "professions-erro" : undefined}>
              <legend className="text-sm font-medium">Profissões pretendidas<span className="text-electric" aria-hidden="true"> *</span></legend>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {PROFESSIONS.map((p, i) => (
                  <label key={p} className="flex items-center gap-2 border border-input bg-navy-deep px-3 py-2 text-sm">
                    <input id={`prof-${i}`} type="checkbox" name="professions" value={p} className="accent-primary" />{p}
                  </label>
                ))}
              </div>
              {err("professions") && <p id="professions-erro" role="alert" className="mt-1.5 text-sm text-destructive">{err("professions")}</p>}
            </fieldset>
            <div className="sm:col-span-2"><Field id="location" label="Local da obra" error={err("location")}><input id="location" name="location" className={inputCls} /></Field></div>
            <div className="sm:col-span-2"><Field id="message" label="Detalhes do pedido" required error={err("message")}><textarea id="message" name="message" rows={5} placeholder="Duração prevista, data de início, requisitos técnicos…" className={inputCls} {...aria("message")} /></Field></div>
            <div className="sm:col-span-2">
              <label className="flex items-start gap-2 text-sm text-muted-foreground">
                <input id="consent" name="consent" type="checkbox" className="mt-1 accent-primary" {...aria("consent")} />
                Aceito que a MetalAxis utilize estes dados para responder ao meu pedido.
              </label>
              {err("consent") && <p id="consent-erro" role="alert" className="mt-1 text-sm text-destructive">{err("consent")}</p>}
            </div>
            <div className="sm:col-span-2"><button type="submit" className="bg-primary px-6 py-3 font-semibold text-primary-foreground hover:opacity-90">Continuar no WhatsApp</button></div>
          </form>
        )}
      </section>
    </>
  );
}

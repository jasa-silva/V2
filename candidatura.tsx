import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Field, NotConnectedNotice, ReadyPanel, fieldErrors, inputCls } from "@/components/site/FormBits";
import { PageHero } from "@/components/site/PageHero";
import { candidateSchema, mailtoHref, validateCv } from "@/lib/forms";
import { PROFESSIONS } from "@/lib/site";

const TITLE = "Candidatura de profissionais | MetalAxis";
const DESC = "Soldadores, caldeireiros, tubistas, serralheiros, electricistas, pintores industriais e decapadores: envie a sua candidatura com CV à MetalAxis.";

export const Route = createFileRoute("/candidatura")({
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
  component: CandidatePage,
});

function CandidatePage() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [ready, setReady] = useState<{ href: string; cv: string } | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const cv = fd.get("cv");
    const file = cv instanceof File && cv.size > 0 ? cv : null;
    const r = candidateSchema.safeParse({
      name: fd.get("name") ?? "",
      email: fd.get("email") ?? "",
      phone: fd.get("phone") ?? "",
      profession: fd.get("profession") ?? "",
      experience: fd.get("experience") ?? "",
      message: fd.get("message") ?? "",
      consent: fd.get("consent") === "on",
    });
    const errs = r.success ? {} : fieldErrors(r.error.issues);
    const cvErr = validateCv(file);
    if (cvErr) errs["cv"] = cvErr;
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first || !r.success || !file) {
      if (first) document.getElementById(first)?.focus();
      return;
    }
    const d = r.data;
    setReady({
      cv: file.name,
      href: mailtoHref(`Candidatura: ${d.profession}, ${d.name}`, [
        `Nome: ${d.name}`, `Email: ${d.email}`, `Telefone: ${d.phone}`, `Profissão: ${d.profession}`,
        `Experiência: ${d.experience || "não indicado"}`, "", d.message, "", `[Anexar CV: ${file.name}]`,
      ]),
    });
  }

  const err = (k: string) => errors[k];
  const aria = (k: string) => (err(k) ? { "aria-invalid": true as const, "aria-describedby": `${k}-erro` } : {});

  return (
    <>
      <PageHero eyebrow="PROFISSIONAIS" title="Candidatura" intro="Procura integrar projetos de metalomecânica, construção e reparação naval ou construção civil? Envie-nos os seus dados e o seu CV." />
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        {ready ? (
          <ReadyPanel
            href={ready.href}
            onBack={() => setReady(null)}
            extra={<p className="mt-3 font-semibold text-electric">Importante: os programas de email não anexam ficheiros automaticamente. Anexe manualmente o ficheiro «{ready.cv}» antes de enviar.</p>}
          />
        ) : (
          <form noValidate onSubmit={onSubmit} className="panel grid gap-5 p-6 sm:grid-cols-2 sm:p-8">
            <div className="sm:col-span-2"><NotConnectedNotice /></div>
            <Field id="name" label="Nome completo" required error={err("name")}><input id="name" name="name" autoComplete="name" className={inputCls} {...aria("name")} /></Field>
            <Field id="email" label="Email" required error={err("email")}><input id="email" name="email" type="email" autoComplete="email" className={inputCls} {...aria("email")} /></Field>
            <Field id="phone" label="Telefone" required error={err("phone")}><input id="phone" name="phone" type="tel" autoComplete="tel" className={inputCls} {...aria("phone")} /></Field>
            <Field id="profession" label="Profissão" required error={err("profession")}>
              <select id="profession" name="profession" defaultValue="" className={inputCls} {...aria("profession")}>
                <option value="" disabled>Selecione…</option>
                {PROFESSIONS.map((p) => <option key={p}>{p}</option>)}
              </select>
            </Field>
            <Field id="experience" label="Anos de experiência" error={err("experience")}><input id="experience" name="experience" className={inputCls} /></Field>
            <Field id="cv" label="CV (PDF ou Word, até 5 MB)" required error={err("cv")}>
              <input id="cv" name="cv" type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" className={`${inputCls} file:mr-3 file:border-0 file:bg-secondary file:px-3 file:py-1 file:text-foreground`} {...aria("cv")} />
            </Field>
            <div className="sm:col-span-2"><Field id="message" label="Mensagem" error={err("message")}><textarea id="message" name="message" rows={4} placeholder="Disponibilidade, certificações de soldadura, experiência relevante…" className={inputCls} {...aria("message")} /></Field></div>
            <div className="sm:col-span-2">
              <label className="flex items-start gap-2 text-sm text-muted-foreground">
                <input id="consent" name="consent" type="checkbox" className="mt-1 accent-primary" {...aria("consent")} />
                Aceito que a MetalAxis utilize estes dados no âmbito de processos de recrutamento.
              </label>
              {err("consent") && <p id="consent-erro" role="alert" className="mt-1 text-sm text-destructive">{err("consent")}</p>}
            </div>
            <div className="sm:col-span-2"><button type="submit" className="bg-primary px-6 py-3 font-semibold text-primary-foreground hover:opacity-90">Validar candidatura</button></div>
          </form>
        )}
      </section>
    </>
  );
}

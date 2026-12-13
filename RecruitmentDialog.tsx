import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, FileText, LoaderCircle, Paperclip, ShieldCheck } from "lucide-react";
import {
  Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { PROFESSIONS } from "@/lib/site";

const inputClass = "h-11 w-full rounded-md border border-white/15 bg-black/55 px-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-electric focus:ring-1 focus:ring-electric";
const labelClass = "mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-foreground/75";

type Props = { label: string; className: string; icon?: boolean; };

export function RecruitmentDialog({ label, className, icon = true }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<"success" | "error" | null>(null);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setResult(null);
    setError("");
    const form = event.currentTarget;
    if (!file) {
      setError("Anexe o seu currículo em PDF ou Word.");
      return;
    }
    const allowed = [".pdf", ".doc", ".docx"];
    const extension = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();
    if (!allowed.includes(extension) || file.size > 5 * 1024 * 1024) {
      setError("O currículo deve estar em PDF ou Word e não pode exceder 5 MB.");
      return;
    }
    setSending(true);
    try {
      const response = await fetch("/api/candidatura", { method: "POST", body: new FormData(form) });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.statusMessage || data.message || "Não foi possível enviar a candidatura. Tente novamente.");
      setResult("success");
      setFile(null);
      form.reset();
    } catch (err) {
      setResult("error");
      setError(err instanceof Error ? err.message : "Ocorreu um erro ao enviar a candidatura.");
    } finally {
      setSending(false);
    }
  }

  return (
    <Dialog onOpenChange={(open) => { if (!open) { setResult(null); setError(""); } }}>
      <DialogTrigger asChild>
        <button type="button" className={className}>
          {icon && <ArrowUpRight className="h-4 w-4" />}
          {label}
        </button>
      </DialogTrigger>
      <DialogContent className="max-h-[92vh] w-[calc(100%-1rem)] max-w-5xl overflow-y-auto border border-white/15 bg-[#070b14] p-0 text-foreground shadow-[0_30px_100px_-30px_rgba(0,0,0,.9)] sm:rounded-xl">
        <div className="grid md:grid-cols-[0.78fr_1.22fr]">
          <aside className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(ellipse_at_15%_10%,rgba(0,116,255,.22),transparent_58%),linear-gradient(145deg,#0b1425,#05070c)] p-6 sm:p-8 md:border-b-0 md:border-r">
            <div className="mb-10 inline-flex items-center gap-2 border border-electric/35 bg-electric/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-electric">
              <span className="h-1.5 w-1.5 rounded-full bg-electric" /> Recrutamento MetalAxis
            </div>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.24em] text-electric">O próximo passo começa aqui</p>
            <h2 className="mt-4 font-display text-4xl font-bold uppercase leading-[1.02] sm:text-5xl">Faça parte da nossa <span className="text-electric">equipa</span></h2>
            <p className="mt-5 text-sm leading-relaxed text-white/65">Partilhe os seus dados e a sua experiência profissional. A nossa equipa terá a sua candidatura em consideração quando surgir uma oportunidade adequada ao seu perfil.</p>
            <div className="mt-8 space-y-4 border-t border-white/10 pt-6">
              <div className="flex gap-3"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-electric"/><p className="text-xs leading-relaxed text-white/65">Os dados são utilizados para efeitos de análise e contacto no âmbito do recrutamento.</p></div>
              <div className="flex gap-3"><FileText className="mt-0.5 h-5 w-5 shrink-0 text-electric"/><p className="text-xs leading-relaxed text-white/65">Aceitamos currículos em PDF, DOC ou DOCX até 5 MB.</p></div>
            </div>
          </aside>
          <div className="p-5 sm:p-8">
            <DialogHeader className="mb-6 text-left">
              <p className="font-display text-[10px] font-semibold uppercase tracking-[0.22em] text-electric">Candidatura espontânea</p>
              <DialogTitle className="mt-2 font-display text-2xl font-bold uppercase">Dados do candidato</DialogTitle>
              <DialogDescription className="text-sm text-white/55">Preencha os campos assinalados e anexe o seu currículo.</DialogDescription>
            </DialogHeader>
            {result === "success" ? (
              <div className="flex min-h-72 flex-col items-center justify-center text-center">
                <CheckCircle2 className="h-12 w-12 text-electric"/>
                <h3 className="mt-4 font-display text-2xl font-bold uppercase">Candidatura recebida</h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/60">Obrigado pelo seu interesse na MetalAxis. Os seus dados e currículo foram enviados para a nossa equipa.</p>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-4">
                <div>
                  <label className={labelClass} htmlFor="candidate-name">Nome completo *</label>
                  <input id="candidate-name" name="name" autoComplete="name" required maxLength={100} placeholder="O seu nome completo" className={inputClass}/>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div><label className={labelClass} htmlFor="candidate-phone">Telefone *</label><input id="candidate-phone" name="phone" type="tel" autoComplete="tel" required maxLength={30} placeholder="+351 ..." className={inputClass}/></div>
                  <div><label className={labelClass} htmlFor="candidate-email">Email *</label><input id="candidate-email" name="email" type="email" autoComplete="email" required maxLength={255} placeholder="nome@email.com" className={inputClass}/></div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div><label className={labelClass} htmlFor="candidate-profession">Área profissional *</label><select id="candidate-profession" name="profession" required defaultValue="" className={inputClass}><option value="" disabled>Selecione a profissão</option>{PROFESSIONS.map((profession) => <option key={profession} value={profession} className="bg-[#0b1425]">{profession}</option>)}</select></div>
                  <div><label className={labelClass} htmlFor="candidate-experience">Experiência profissional</label><select id="candidate-experience" name="experience" defaultValue="" className={inputClass}><option value="" className="bg-[#0b1425]">Selecione</option>{["Sem experiência","Menos de 2 anos","2 a 5 anos","5 a 10 anos","Mais de 10 anos"].map((v) => <option key={v} value={v} className="bg-[#0b1425]">{v}</option>)}</select></div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div><label className={labelClass} htmlFor="candidate-country">País de residência</label><input id="candidate-country" name="country" maxLength={80} placeholder="País onde reside" className={inputClass}/></div>
                  <div><label className={labelClass} htmlFor="candidate-availability">Disponibilidade para viajar</label><select id="candidate-availability" name="availability" defaultValue="" className={inputClass}><option value="" className="bg-[#0b1425]">Selecione</option>{["Sim","Não","A avaliar"].map((v) => <option key={v} value={v} className="bg-[#0b1425]">{v}</option>)}</select></div>
                </div>
                <div>
                  <label className={labelClass} htmlFor="candidate-message">Informações adicionais</label>
                  <textarea id="candidate-message" name="message" rows={3} maxLength={1500} placeholder="Disponibilidade, documentação ou outras informações relevantes..." className={inputClass + " h-auto min-h-20 resize-y py-3"}/>
                </div>
                <div>
                  <label className={labelClass} htmlFor="candidate-cv">Currículo *</label>
                  <label htmlFor="candidate-cv" className="flex min-h-20 cursor-pointer items-center justify-center gap-3 rounded-md border border-dashed border-electric/55 bg-electric/[0.045] px-4 py-4 text-center transition-colors hover:bg-electric/10">
                    <Paperclip className="h-5 w-5 shrink-0 text-electric"/>
                    <span className="min-w-0"><span className="block text-sm font-semibold">{file ? file.name : "Anexar currículo"}</span><span className="mt-1 block text-xs text-white/45">PDF, DOC ou DOCX · Máximo 5 MB</span></span>
                    <input id="candidate-cv" name="cv" type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" required className="sr-only" onChange={(e) => setFile(e.target.files?.[0] ?? null)}/>
                  </label>
                </div>
                <div className="flex items-start gap-3">
                  <input id="candidate-consent" name="consent" type="checkbox" value="yes" required className="mt-1 h-4 w-4 shrink-0 accent-[#1685f8]"/>
                  <label htmlFor="candidate-consent" className="text-xs leading-relaxed text-white/60">Autorizo a utilização dos meus dados e do currículo para efeitos de recrutamento e contacto pela MetalAxis. *</label>
                </div>
                <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden"/>
                {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
                {result === "error" && <p role="alert" className="text-sm text-red-400">O envio não foi concluído.</p>}
                <button type="submit" disabled={sending} className="inline-flex min-h-12 w-full items-center justify-center gap-2 bg-electric px-5 py-3 font-display text-sm font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60">
                  {sending ? <><LoaderCircle className="h-4 w-4 animate-spin"/> A enviar candidatura...</> : <>Enviar candidatura <ArrowUpRight className="h-4 w-4"/></>}
                </button>
                <p className="text-center text-[10px] leading-relaxed text-white/35">Os campos assinalados com * são obrigatórios.</p>
              </form>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

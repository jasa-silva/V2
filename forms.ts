import { z } from "zod";
import { CONTACT_EMAIL, PROFESSIONS, PROPOSAL_WHATSAPP_INTRO, WHATSAPP_NUMBER } from "./site";

export const MAX_CV_BYTES = 5 * 1024 * 1024;
export const CV_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

const text = (label: string, max: number) =>
  z.string().trim().min(1, `Indique ${label}.`).max(max, `Máximo de ${max} caracteres.`);
const email = z.string().trim().min(1, "Indique o email.").email("Email inválido.").max(255);
const phone = z
  .string()
  .trim()
  .max(30, "Máximo de 30 caracteres.")
  .regex(/^[+\d\s()-]*$/, "Utilize apenas números, espaços e +.");
const consent = z.literal(true, { error: "É necessário aceitar o tratamento dos dados." });

export const proposalSchema = z.object({
  company: text("a empresa", 120),
  name: text("o nome", 100),
  email,
  phone,
  area: z.string().trim().min(1, "Escolha uma área."),
  professions: z.array(z.enum(PROFESSIONS)).min(1, "Escolha pelo menos uma profissão."),
  quantity: z.string().trim().max(60),
  location: z.string().trim().max(120),
  message: text("os detalhes do pedido", 2000),
  consent,
});
export type ProposalData = z.infer<typeof proposalSchema>;

export const candidateSchema = z.object({
  name: text("o nome", 100),
  email,
  phone: phone.min(1, "Indique um telefone."),
  profession: z.enum(PROFESSIONS, { error: "Escolha uma profissão." }),
  experience: z.string().trim().max(60),
  message: z.string().trim().max(1500, "Máximo de 1500 caracteres."),
  consent,
});
export type CandidateData = z.infer<typeof candidateSchema>;

export function validateCv(file: File | null | undefined): string | null {
  if (!file) return "Anexe o seu CV.";
  if (!CV_TYPES.includes(file.type)) return "O CV deve estar em PDF ou Word.";
  if (file.size > MAX_CV_BYTES) return "O CV não pode exceder 5 MB.";
  return null;
}

export function mailtoHref(subject: string, lines: string[]): string {
  return `mailto:${CONTACT_EMAIL.toLowerCase()}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}

export function proposalWhatsappHref(d: ProposalData, number: string = WHATSAPP_NUMBER): string {
  const text = [
    PROPOSAL_WHATSAPP_INTRO, "",
    `Empresa: ${d.company}`, `Responsável: ${d.name}`, `Email: ${d.email}`, `Telefone: ${d.phone || "não indicado"}`,
    `Área de atuação: ${d.area}`, `Profissões: ${d.professions.join(", ")}`, `Nº de profissionais: ${d.quantity || "não indicado"}`,
    `Local: ${d.location || "não indicado"}`, "", d.message,
  ].join("\n");
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}

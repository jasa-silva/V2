import { describe, expect, it } from "vitest";
import { RECRUITMENT_MAILTO, whatsappHref } from "@/lib/site";

describe("CTAs", () => {
  it("sem número configurado não gera link WhatsApp", () => {
    expect(whatsappHref("")).toBeNull();
  });
  it("pedir proposta abre o WhatsApp oficial", () => {
    expect(whatsappHref()?.startsWith("https://wa.me/351963261601?text=")).toBe(true);
  });
  it("com número gera link wa.me com mensagem", () => {
    expect(whatsappHref("+351 900 000 000", "Olá")).toBe("https://wa.me/351900000000?text=Ol%C3%A1");
  });
  it("recrutamento abre email oficial com assunto de candidatura", () => {
    expect(RECRUITMENT_MAILTO.startsWith("mailto:geral@metal-axis.com?subject=")).toBe(true);
    expect(decodeURIComponent(RECRUITMENT_MAILTO)).toContain("Candidatura METALAXIS");
  });
});

import { proposalWhatsappHref } from "@/lib/forms";
describe("formulário de proposta", () => {
  it("encaminha os dados para o WhatsApp oficial com a mensagem de pedido", () => {
    const href = proposalWhatsappHref({ company: "ACME", name: "Ana", email: "a@b.pt", phone: "", area: "Construção naval", professions: ["Soldador"], quantity: "3", location: "Aveiro", message: "Detalhes", consent: true });
    expect(href.startsWith("https://wa.me/351963261601?text=")).toBe(true);
    const t = decodeURIComponent(href.split("text=")[1] ?? "");
    expect(t).toContain("Gostaria de solicitar uma proposta empresarial");
    expect(t).toContain("Empresa: ACME");
  });
});

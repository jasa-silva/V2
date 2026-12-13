import { describe, expect, it } from "vitest";
import { candidateSchema, proposalSchema, validateCv } from "@/lib/forms";

describe("formulários", () => {
  it("pedido de proposta exige pelo menos uma profissão", () => {
    const r = proposalSchema.safeParse({ company: "X", name: "A", email: "a@b.pt", phone: "", area: "Construção naval", professions: [], quantity: "", location: "", message: "Olá", consent: true });
    expect(r.success).toBe(false);
  });
  it("candidatura exige consentimento", () => {
    const r = candidateSchema.safeParse({ name: "A", email: "a@b.pt", phone: "912", profession: "Soldador", experience: "", message: "", consent: false });
    expect(r.success).toBe(false);
  });
  it("CV tem de ser PDF ou Word até 5 MB", () => {
    expect(validateCv(null)).not.toBeNull();
    expect(validateCv(new File(["x"], "cv.png", { type: "image/png" }))).not.toBeNull();
    expect(validateCv(new File(["x"], "cv.pdf", { type: "application/pdf" }))).toBeNull();
  });
});

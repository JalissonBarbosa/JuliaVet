import { describe, expect, it } from "vitest";
import { buildWhatsappMessage, emptyContactForm, formatPhone, validateContactForm } from "./whatsapp";
import { whatsappLink } from "@/config/site";

const valid = {
  tutorName: "Ana",
  whatsapp: "62999998888",
  petName: "Mel",
  species: "Gato",
  service: "Visitas domiciliares",
  period: "20 a 27 de dezembro",
  message: "Ela é tímida no começo.",
};

describe("formatPhone", () => {
  it("formata celular com 11 dígitos", () => expect(formatPhone("62983462008")).toBe("(62) 98346-2008"));
  it("formata fixo com 10 dígitos", () => expect(formatPhone("6232221111")).toBe("(62) 3222-1111"));
  it("ignora caracteres e limita tamanho", () => expect(formatPhone("abc62983462008999")).toBe("(62) 98346-2008"));
});

describe("validateContactForm", () => {
  it("exige todos os campos, exceto a mensagem", () => {
    const errors = validateContactForm(emptyContactForm);
    expect(Object.keys(errors).sort()).toEqual(
      ["period", "petName", "service", "species", "tutorName", "whatsapp"].sort(),
    );
  });
  it("aceita mensagem vazia", () => expect(validateContactForm({ ...valid, message: "" })).toEqual({}));
  it("aceita dados válidos", () => expect(validateContactForm(valid)).toEqual({}));
  it("rejeita telefone curto", () =>
    expect(validateContactForm({ ...valid, whatsapp: "9999" }).whatsapp).toBeDefined());
});

describe("buildWhatsappMessage", () => {
  it("inclui todos os dados preenchidos", () => {
    const msg = buildWhatsappMessage(valid);
    for (const part of [
      "Ana",
      "(62) 99999-8888",
      "Mel",
      "Gato",
      "Visitas domiciliares",
      "20 a 27 de dezembro",
      "tímida",
    ]) {
      expect(msg).toContain(part);
    }
  });
  it("omite o bloco de mensagem quando vazia", () => {
    const msg = buildWhatsappMessage({ ...valid, message: "   " });
    expect(msg).not.toContain("Mensagem");
    expect(msg.endsWith("20 a 27 de dezembro")).toBe(true);
  });
  it("gera link wa.me codificado", () => {
    const link = whatsappLink(buildWhatsappMessage(valid));
    expect(link.startsWith("https://wa.me/5562983462008?text=")).toBe(true);
    expect(link).not.toContain(" ");
  });
});

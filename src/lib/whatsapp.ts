import { nameVars, site } from "@/config/site";
import { fill } from "@/lib/text";

export type ContactFormData = {
  tutorName: string;
  whatsapp: string;
  petName: string;
  species: string;
  service: string;
  period: string;
  message: string;
};

export type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;

export const emptyContactForm: ContactFormData = {
  tutorName: "",
  whatsapp: "",
  petName: "",
  species: "",
  service: "",
  period: "",
  message: "",
};

const onlyDigits = (value: string) => value.replace(/\D/g, "");

/** Formata enquanto o usuário digita: (62) 98346-2008 */
export function formatPhone(value: string): string {
  const d = onlyDigits(value).slice(0, 11);
  if (d.length === 0) return "";
  if (d.length <= 2) return `(${d}`;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

export function validateContactForm(data: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const msg = site.ui.form.errors;
  const phone = onlyDigits(data.whatsapp);

  if (data.tutorName.trim().length < 2) errors.tutorName = msg.tutorName;
  if (phone.length < 10 || phone.length > 11) errors.whatsapp = msg.whatsapp;
  if (data.petName.trim().length < 1) errors.petName = msg.petName;
  if (!data.species) errors.species = msg.species;
  if (!data.service) errors.service = msg.service;
  if (data.period.trim().length < 3) errors.period = msg.period;
  // "Mensagem" é opcional.

  return errors;
}

export function buildWhatsappMessage(data: ContactFormData): string {
  const t = site.ui.form.whatsappMessage;
  const message = data.message.trim();
  return [
    fill(t.intro, nameVars),
    "",
    `*${t.tutorName}:* ${data.tutorName.trim()}`,
    `*${t.whatsapp}:* ${formatPhone(data.whatsapp)}`,
    `*${t.petName}:* ${data.petName.trim()}`,
    `*${t.species}:* ${data.species}`,
    `*${t.service}:* ${data.service}`,
    `*${t.period}:* ${data.period.trim()}`,
    ...(message ? ["", `*${t.message}:*`, message] : []),
  ].join("\n");
}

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
  const phone = onlyDigits(data.whatsapp);

  if (data.tutorName.trim().length < 2) errors.tutorName = "Informe seu nome.";
  if (phone.length < 10 || phone.length > 11)
    errors.whatsapp = "Informe um WhatsApp com DDD, por exemplo (62) 99999-9999.";
  if (data.petName.trim().length < 1) errors.petName = "Informe o nome do animal.";
  if (!data.species) errors.species = "Escolha a espécie.";
  if (!data.service) errors.service = "Escolha o serviço desejado.";
  if (data.period.trim().length < 3) errors.period = "Informe a data ou o período, por exemplo: 20 a 27 de dezembro.";
  // "Mensagem" é opcional (fase 2).

  return errors;
}

export function buildWhatsappMessage(data: ContactFormData): string {
  const message = data.message.trim();
  return [
    "Olá, Júlia! Vim pelo site e gostaria de solicitar um atendimento.",
    "",
    `*Tutor(a):* ${data.tutorName.trim()}`,
    `*WhatsApp:* ${formatPhone(data.whatsapp)}`,
    `*Nome do pet:* ${data.petName.trim()}`,
    `*Espécie:* ${data.species}`,
    `*Serviço:* ${data.service}`,
    `*Data ou período:* ${data.period.trim()}`,
    ...(message ? ["", "*Mensagem:*", message] : []),
  ].join("\n");
}

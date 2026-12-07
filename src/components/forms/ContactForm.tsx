"use client";

import { useId, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { CircleAlert, CircleCheck, RotateCcw } from "lucide-react";
import { site, whatsappLink } from "@/config/site";
import {
  buildWhatsappMessage,
  emptyContactForm,
  formatPhone,
  validateContactForm,
  type ContactFormData,
  type ContactFormErrors,
} from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/icons";
import { buttonClass } from "@/components/ui/Button";

type Status = "idle" | "sent";

const fieldBase =
  "w-full rounded-2xl border bg-white/70 px-4 py-3.5 text-base text-graphite placeholder:text-graphite/45 transition-[border-color,box-shadow] focus:outline-none focus:ring-4";
const fieldOk = "border-graphite/15 focus:border-olive focus:ring-olive/20";
const fieldErr = "border-coral-deep focus:border-coral-deep focus:ring-coral/30";

export function ContactForm() {
  const uid = useId();
  const [data, setData] = useState<ContactFormData>(emptyContactForm);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [sentLink, setSentLink] = useState("");

  const id = (name: keyof ContactFormData) => `${uid}-${name}`;

  function update(name: keyof ContactFormData) {
    return (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const value = name === "whatsapp" ? formatPhone(e.target.value) : e.target.value;
      const next = { ...data, [name]: value };
      setData(next);
      if (submitted) setErrors(validateContactForm(next));
    };
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    const found = validateContactForm(data);
    setErrors(found);

    const firstInvalid = Object.keys(found)[0] as keyof ContactFormData | undefined;
    if (firstInvalid) {
      document.getElementById(id(firstInvalid))?.focus();
      return;
    }

    const link = whatsappLink(buildWhatsappMessage(data));
    setSentLink(link);
    setStatus("sent");
    window.open(link, "_blank", "noopener,noreferrer");
  }

  function reset() {
    setData(emptyContactForm);
    setErrors({});
    setSubmitted(false);
    setStatus("idle");
    requestAnimationFrame(() => document.getElementById(id("tutorName"))?.focus());
  }

  if (status === "sent") {
    return (
      <div role="status" aria-live="polite" className="bg-cream text-graphite rounded-[2rem] p-7 sm:p-10">
        <span className="bg-sage text-olive-deep grid size-14 place-items-center rounded-full">
          <CircleCheck size={28} aria-hidden="true" />
        </span>
        <h3 className="mt-6 text-3xl">Mensagem pronta no WhatsApp</h3>
        <p className="text-graphite/75 mt-3 max-w-md">
          Abrimos o WhatsApp com os dados de {data.petName.trim()} já organizados. Confira e toque em enviar para a
          Júlia receber.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={sentLink} target="_blank" rel="noopener noreferrer" className={buttonClass("primary")}>
            <WhatsAppIcon size={20} />
            Abrir o WhatsApp novamente
          </a>
          <button type="button" onClick={reset} className={buttonClass("ghost")}>
            <RotateCcw size={18} aria-hidden="true" />
            Preencher outro pedido
          </button>
        </div>
      </div>
    );
  }

  const errorCount = Object.keys(errors).length;

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      aria-describedby={`${uid}-hint`}
      className="bg-cream text-graphite rounded-[2rem] p-6 sm:p-10"
    >
      <p id={`${uid}-hint`} className="text-graphite/70 text-sm">
        Todos os campos são obrigatórios, exceto a mensagem.
      </p>

      {submitted && errorCount > 0 && (
        <p
          role="alert"
          className="bg-coral/20 text-coral-deep mt-4 flex items-center gap-2 rounded-2xl px-4 py-3 text-[0.95rem] font-medium"
        >
          <CircleAlert size={18} aria-hidden="true" />
          {errorCount === 1 ? "Falta corrigir 1 campo." : `Falta corrigir ${errorCount} campos.`}
        </p>
      )}

      <fieldset className="mt-7">
        <legend className={legendClass}>Seus dados</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Seu nome" htmlFor={id("tutorName")} error={errors.tutorName}>
            <input
              id={id("tutorName")}
              name="tutorName"
              autoComplete="name"
              enterKeyHint="next"
              value={data.tutorName}
              onChange={update("tutorName")}
              aria-invalid={!!errors.tutorName}
              aria-describedby={errors.tutorName ? `${id("tutorName")}-erro` : undefined}
              className={`${fieldBase} ${errors.tutorName ? fieldErr : fieldOk}`}
            />
          </Field>

          <Field label="Seu WhatsApp" htmlFor={id("whatsapp")} error={errors.whatsapp}>
            <input
              id={id("whatsapp")}
              name="whatsapp"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              enterKeyHint="next"
              placeholder="(62) 99999-9999"
              value={data.whatsapp}
              onChange={update("whatsapp")}
              aria-invalid={!!errors.whatsapp}
              aria-describedby={errors.whatsapp ? `${id("whatsapp")}-erro` : undefined}
              className={`${fieldBase} ${errors.whatsapp ? fieldErr : fieldOk}`}
            />
          </Field>
        </div>
      </fieldset>

      <fieldset className="mt-8">
        <legend className={legendClass}>Sobre o pet</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Nome do animal" htmlFor={id("petName")} error={errors.petName}>
            <input
              id={id("petName")}
              name="petName"
              autoComplete="off"
              enterKeyHint="next"
              value={data.petName}
              onChange={update("petName")}
              aria-invalid={!!errors.petName}
              aria-describedby={errors.petName ? `${id("petName")}-erro` : undefined}
              className={`${fieldBase} ${errors.petName ? fieldErr : fieldOk}`}
            />
          </Field>

          <Field label="Espécie" htmlFor={id("species")} error={errors.species}>
            <Select
              id={id("species")}
              value={data.species}
              onChange={update("species")}
              options={site.form.species}
              invalid={!!errors.species}
            />
          </Field>
        </div>
      </fieldset>

      <fieldset className="mt-8">
        <legend className={legendClass}>Atendimento</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Serviço desejado" htmlFor={id("service")} error={errors.service}>
            <Select
              id={id("service")}
              value={data.service}
              onChange={update("service")}
              options={site.form.services}
              invalid={!!errors.service}
            />
          </Field>

          <Field label="Data ou período" htmlFor={id("period")} error={errors.period}>
            <input
              id={id("period")}
              name="period"
              autoComplete="off"
              enterKeyHint="next"
              placeholder="Ex.: 20 a 27 de dezembro"
              value={data.period}
              onChange={update("period")}
              aria-invalid={!!errors.period}
              aria-describedby={errors.period ? `${id("period")}-erro` : undefined}
              className={`${fieldBase} ${errors.period ? fieldErr : fieldOk}`}
            />
          </Field>

          <Field label="Mensagem" optional htmlFor={id("message")} className="sm:col-span-2">
            <textarea
              id={id("message")}
              name="message"
              rows={4}
              enterKeyHint="done"
              placeholder="Rotina, idade, temperamento ou cuidados especiais do seu pet."
              value={data.message}
              onChange={update("message")}
              className={`${fieldBase} resize-y ${fieldOk}`}
            />
          </Field>
        </div>
      </fieldset>

      <button type="submit" className={buttonClass("primary", "mt-8 w-full sm:w-auto")}>
        <WhatsAppIcon size={20} />
        Enviar pelo WhatsApp
      </button>
      <p className="text-graphite/65 mt-4 text-sm">
        O WhatsApp abre com a mensagem pronta. Nenhum dado fica salvo neste site.
      </p>
    </form>
  );
}

const legendClass = "mb-4 font-display text-xl text-olive-deep";

function Field({
  label,
  htmlFor,
  error,
  optional,
  className = "",
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  optional?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-2 block text-[0.95rem] font-semibold">
        {label}
        {optional && <span className="text-graphite/60 ml-1.5 font-normal">(opcional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${htmlFor}-erro`} className="text-coral-deep mt-2 flex items-start gap-1.5 text-sm font-medium">
          <CircleAlert size={16} aria-hidden="true" className="mt-0.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

function Select({
  id,
  value,
  onChange,
  options,
  invalid,
}: {
  id: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
  options: readonly string[];
  invalid: boolean;
}) {
  return (
    <div className="relative">
      <select
        id={id}
        value={value}
        onChange={onChange}
        aria-invalid={invalid}
        aria-describedby={invalid ? `${id}-erro` : undefined}
        className={`${fieldBase} appearance-none pr-11 ${value ? "" : "text-graphite/45"} ${invalid ? fieldErr : fieldOk}`}
      >
        <option value="" disabled>
          Selecione
        </option>
        {options.map((o) => (
          <option key={o} value={o} className="text-graphite">
            {o}
          </option>
        ))}
      </select>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="text-graphite/60 pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>
  );
}

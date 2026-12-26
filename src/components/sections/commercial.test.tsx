import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { Professional, ServiceInfo } from "@/config/site";

/**
 * Regras de exibição dos campos comerciais, testadas com dados controlados
 * (independentes do conteúdo real em site.ts):
 * - campo vazio nunca aparece na produção; na prévia aparece como marcador "[...]";
 * - campo oculto por decisão da cliente nunca aparece, nem como marcador;
 * - o CRMV só aparece se showRegistry for true;
 * - formação e experiência só aparecem se showEducation / showExperience forem true.
 */
const empty = { summary: null, details: [] };
const emptyInfo: ServiceInfo = { area: empty, species: empty, hours: empty, pricing: empty };
const emptyPro: Professional = {
  crmv: null,
  showRegistry: true,
  education: [],
  showEducation: true,
  experience: null,
  showExperience: true,
};

async function render(
  component: "band" | "details" | "footer",
  opts: { markers: boolean; info?: ServiceInfo; professional?: Professional; registryPending?: boolean },
) {
  vi.resetModules();
  vi.doMock("@/config/publication", () => ({ showReviewMarkers: opts.markers }));
  const real = await vi.importActual<typeof import("@/config/site")>("@/config/site");
  vi.doMock("@/config/site", () => ({
    ...real,
    site: {
      ...real.site,
      professional: opts.professional ?? emptyPro,
      review: { ...real.site.review, registryPending: opts.registryPending ?? false },
      services: { ...real.site.services, info: opts.info ?? emptyInfo },
    },
  }));
  if (component === "band") {
    const { ServiceInfoBand } = await import("./ServiceInfoBand");
    return renderToStaticMarkup(<ServiceInfoBand />);
  }
  if (component === "details") {
    const { ProfessionalDetails } = await import("./ProfessionalDetails");
    return renderToStaticMarkup(<ProfessionalDetails />);
  }
  const { Footer } = await import("@/components/layout/Footer");
  return renderToStaticMarkup(<Footer />);
}

afterEach(() => {
  vi.doUnmock("@/config/site");
  vi.doUnmock("@/config/publication");
});

describe("área, animais, horários e valores no bloco 'Como agendar' da consulta", () => {
  it("some por completo na produção quando tudo está vazio", async () => {
    expect(await render("band", { markers: false })).toBe("");
  });

  it("mostra os quatro marcadores na prévia quando tudo está vazio", async () => {
    const html = await render("band", { markers: true });
    expect(html).toContain("[Área de atendimento]");
    expect(html).toContain("[Animais atendidos]");
    expect(html).toContain("[Horários]");
    expect(html).toContain("[Valores e condições]");
  });

  it("na produção, mostra só os blocos preenchidos", async () => {
    const info: ServiceInfo = { ...emptyInfo, area: { summary: "Região de teste", details: ["Detalhe de teste"] } };
    const html = await render("band", { markers: false, info });
    expect(html).toContain("Região de teste");
    expect(html).toContain("Detalhe de teste");
    expect(html).not.toContain("Horários");
    expect(html).not.toContain("data-review-marker");
  });

  it("bloco oculto por decisão da cliente não aparece nem como marcador na prévia", async () => {
    const info: ServiceInfo = {
      area: { summary: "Região de teste", details: [] },
      species: empty,
      hours: { summary: null, details: [], hidden: true },
      pricing: { summary: "Sob consulta", details: [] },
    };
    const html = await render("band", { markers: true, info });
    expect(html).not.toContain("Horários");
    expect(html).toContain("Região de teste");
    expect(html).toContain("Sob consulta");
  });

  it("mostra área antes de valores, sem o bloco oculto entre eles", async () => {
    const info: ServiceInfo = {
      area: { summary: "Área X", details: [] },
      species: empty,
      hours: { summary: "Horário Y", details: [], hidden: true },
      pricing: { summary: "Valor Z", details: [] },
    };
    const html = await render("band", { markers: false, info });
    expect(html.indexOf("Área X")).toBeLessThan(html.indexOf("Valor Z"));
    expect(html).not.toContain("Horário Y");
  });
});

describe("formação, experiência e registro no 'Sobre'", () => {
  it("some por completo na produção quando tudo está vazio", async () => {
    expect(await render("details", { markers: false })).toBe("");
  });

  it("mostra os marcadores na prévia quando tudo está vazio", async () => {
    const html = await render("details", { markers: true });
    expect(html).toContain("[Formação]");
    expect(html).toContain("[Experiência]");
    expect(html).toContain("[Registro profissional]");
  });

  it("na produção, mostra só o que foi preenchido", async () => {
    const professional: Professional = {
      ...emptyPro,
      crmv: "CRMV-XX 0000",
      education: [{ title: "Curso X", year: "2000" }],
    };
    const html = await render("details", { markers: false, professional });
    expect(html).toContain("Curso X (2000)");
    expect(html).toContain("CRMV-XX 0000");
    expect(html).not.toContain("Experiência");
  });

  it("não mostra o CRMV quando showRegistry é false, mesmo preenchido e na prévia", async () => {
    const professional: Professional = { ...emptyPro, crmv: "CRMV-XX 0000", showRegistry: false };
    const about = await render("details", { markers: true, professional });
    const footer = await render("footer", { markers: true, professional });
    expect(about).not.toContain("CRMV-XX 0000");
    expect(about).not.toContain("Registro profissional");
    expect(footer).not.toContain("CRMV-XX 0000");
    expect(footer).not.toContain("Registro profissional");
  });

  it("CRMV em análise: marcador só na prévia, nada na produção", async () => {
    const professional: Professional = { ...emptyPro, showRegistry: false };
    const label = "CRMV: exibição em análise (Manual de Publicidade)";
    const aboutPreview = await render("details", { markers: true, professional, registryPending: true });
    const footerPreview = await render("footer", { markers: true, professional, registryPending: true });
    expect(aboutPreview).toContain(label);
    expect(footerPreview).toContain(label);
    const aboutProd = await render("details", { markers: false, professional, registryPending: true });
    const footerProd = await render("footer", { markers: false, professional, registryPending: true });
    expect(aboutProd).not.toContain(label);
    expect(footerProd).not.toContain(label);
  });

  it("não mostra formação nem experiência desativadas, mesmo preenchidas e na prévia", async () => {
    const professional: Professional = {
      ...emptyPro,
      showRegistry: false,
      education: [{ title: "Curso X", year: "2000" }],
      showEducation: false,
      experience: "Texto de experiência",
      showExperience: false,
    };
    expect(await render("details", { markers: true, professional })).toBe("");
  });
});

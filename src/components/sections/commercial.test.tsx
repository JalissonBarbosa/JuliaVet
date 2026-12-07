import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";

/**
 * Garante a regra principal da Etapa 2: campo vazio nunca aparece na produção,
 * e aparece como marcador "[...]" apenas em desenvolvimento e prévia.
 */
async function render(component: "band" | "details", opts: { markers: boolean; fill?: boolean }) {
  vi.resetModules();
  vi.doMock("@/config/publication", () => ({ showReviewMarkers: opts.markers }));
  if (opts.fill) {
    const real = await vi.importActual<typeof import("@/config/site")>("@/config/site");
    vi.doMock("@/config/site", () => ({
      ...real,
      site: {
        ...real.site,
        professional: { crmv: "CRMV-XX 0000", education: [{ title: "Curso X", year: "2000" }], experience: null },
        services: {
          ...real.site.services,
          info: {
            area: { summary: "Região de teste", details: ["Detalhe de teste"] },
            hours: { summary: null, details: [] },
            pricing: { summary: null, details: [] },
          },
        },
      },
    }));
  }
  const mod = component === "band" ? await import("./ServiceInfoBand") : await import("./ProfessionalDetails");
  const Cmp = "ServiceInfoBand" in mod ? mod.ServiceInfoBand : mod.ProfessionalDetails;
  return renderToStaticMarkup(<Cmp />);
}

afterEach(() => {
  vi.doUnmock("@/config/site");
  vi.doUnmock("@/config/publication");
});

describe("faixa 'Como funciona o atendimento'", () => {
  it("some por completo na produção enquanto tudo estiver vazio", async () => {
    expect(await render("band", { markers: false })).toBe("");
  });

  it("mostra os três marcadores na prévia", async () => {
    const html = await render("band", { markers: true });
    expect(html).toContain("[Área de atendimento]");
    expect(html).toContain("[Horários]");
    expect(html).toContain("[Valores e condições]");
  });

  it("na produção, mostra só os blocos preenchidos", async () => {
    const html = await render("band", { markers: false, fill: true });
    expect(html).toContain("Região de teste");
    expect(html).toContain("Detalhe de teste");
    expect(html).not.toContain("Horários");
    expect(html).not.toContain("data-review-marker");
  });
});

describe("formação, experiência e registro no 'Sobre'", () => {
  it("some por completo na produção enquanto tudo estiver vazio", async () => {
    expect(await render("details", { markers: false })).toBe("");
  });

  it("mostra os marcadores na prévia", async () => {
    const html = await render("details", { markers: true });
    expect(html).toContain("[Formação]");
    expect(html).toContain("[Experiência]");
    expect(html).toContain("[Registro profissional]");
  });

  it("na produção, mostra só o que foi preenchido", async () => {
    const html = await render("details", { markers: false, fill: true });
    expect(html).toContain("Curso X (2000)");
    expect(html).toContain("CRMV-XX 0000");
    expect(html).not.toContain("Experiência");
  });
});

import { describe, expect, it } from "vitest";
import { assertPublishable, publicationIssues, resolveMode, reviewMarkersEnabled } from "./publication";
import { PROVISIONAL_URL, site, type Confirmations } from "./site";

const allConfirmed: Confirmations = Object.fromEntries(
  Object.keys(site.confirmations).map((k) => [k, true]),
) as Confirmations;

describe("modo do site", () => {
  it.each([
    [{ SITE_MODE: "production" }, "production"],
    [{ SITE_MODE: "preview", VERCEL_ENV: "production" }, "preview"],
    [{ VERCEL_ENV: "production" }, "production"],
    [{ VERCEL_ENV: "preview" }, "preview"],
    [{ STATIC_PREVIEW: "1" }, "preview"],
    [{ NODE_ENV: "development" }, "development"],
    [{ NODE_ENV: "production" }, "preview"],
    [{}, "preview"],
  ])("%j → %s", (env, mode) => {
    expect(resolveMode(env)).toBe(mode);
  });

  it("mostra marcadores de revisão só fora da produção", () => {
    expect(reviewMarkersEnabled("development", {})).toBe(true);
    expect(reviewMarkersEnabled("preview", {})).toBe(true);
    expect(reviewMarkersEnabled("preview", { SITE_REVIEW_MARKERS: "0" })).toBe(false);
    expect(reviewMarkersEnabled("production", {})).toBe(false);
  });
});

describe("trava de publicação", () => {
  it("lista o domínio provisório e cada confirmação pendente", () => {
    const issues = publicationIssues({ url: PROVISIONAL_URL, confirmations: site.confirmations });
    const pending = Object.values(site.confirmations).filter((v) => !v).length;
    expect(issues).toHaveLength(pending + 1);
  });

  it("libera quando tudo está confirmado e o domínio é definitivo", () => {
    expect(publicationIssues({ url: "https://exemplo.com.br", confirmations: allConfirmed })).toEqual([]);
  });

  it("bloqueia somente a produção", () => {
    const pending = { url: PROVISIONAL_URL, confirmations: site.confirmations };
    expect(() => assertPublishable("development", pending)).not.toThrow();
    expect(() => assertPublishable("preview", pending)).not.toThrow();
    expect(() => assertPublishable("production", pending)).toThrow(/PUBLICAÇÃO BLOQUEADA/);
  });

  it("não bloqueia a produção quando não há pendências", () => {
    expect(() =>
      assertPublishable("production", { url: "https://exemplo.com.br", confirmations: allConfirmed }),
    ).not.toThrow();
  });
});

describe("informações comerciais (decisões de 21/12/2026)", () => {
  it("formação e experiência ficam vazias até a confirmação documental", () => {
    if (site.confirmations.informacoesComerciais) return;
    expect(site.professional.education).toEqual([]);
    expect(site.professional.experience).toBeNull();
  });

  it("o CRMV não é exibido nem gravado na configuração, a pedido da Júlia", () => {
    expect(site.professional.showRegistry).toBe(false);
    expect(site.professional.crmv).toBeNull();
  });

  it("horários ficam ocultos por decisão da cliente", () => {
    expect(site.services.info.hours.hidden).toBe(true);
    expect(site.services.info.hours.summary).toBeNull();
  });

  it("nenhuma confirmação da trava foi liberada nesta etapa", () => {
    expect(Object.values(site.confirmations).every((v) => v === false)).toBe(true);
  });
});

describe("conteúdo aprovado pelo gerente em 21/12/2026", () => {
  it("área e valores conforme o questionário", () => {
    expect(site.services.info.area.summary).toBe("Goiânia");
    expect(site.services.info.pricing.summary).toBe("Valores sob consulta pelo WhatsApp");
    expect(site.services.info.pricing.details).toEqual(["Pagamento por Pix, dinheiro ou cartão de crédito parcelado"]);
  });

  it("não cita animais silvestres nem consultas na região metropolitana, ainda pendentes", () => {
    const text = JSON.stringify(site).toLowerCase();
    expect(text).not.toContain("silvestre");
    expect(text).not.toContain("metropolitana");
  });

  it("usa o Instagram @vet.julialopes, sem voltar ao perfil anterior", () => {
    expect(site.contact.instagramHandle).toBe("vet.julialopes");
    expect(site.contact.instagramUrl).toBe("https://www.instagram.com/vet.julialopes/");
    expect(JSON.stringify(site)).not.toContain("medvet");
  });

  it("retira do olhar veterinário a orientação para procurar atendimento", () => {
    expect(site.vetEye.scope.includes.join(" ")).not.toContain("Orientação para procurar");
  });
});

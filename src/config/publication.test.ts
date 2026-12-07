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

describe("informações comerciais", () => {
  it("nada é publicado sem a revisão da Júlia: campos vazios enquanto a confirmação estiver pendente", () => {
    if (site.confirmations.informacoesComerciais) return;
    const { professional } = site;
    const { area, hours, pricing } = site.services.info;
    expect(professional.crmv).toBeNull();
    expect(professional.experience).toBeNull();
    expect(professional.education).toEqual([]);
    for (const block of [area, hours, pricing]) {
      expect(block.summary).toBeNull();
      expect(block.details).toEqual([]);
    }
  });
});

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

describe("informações comerciais (decisões de 21/12 e 26/12/2026)", () => {
  it("formação fica fora do site, a pedido da Dra. Julia", () => {
    expect(site.professional.education).toEqual([]);
    expect(site.professional.showEducation).toBe(false);
  });

  it("experiência aparece só no texto do 'Sobre', sem item separado", () => {
    expect(site.professional.experience).toBeNull();
    expect(site.professional.showExperience).toBe(false);
    expect(site.about.paragraphs[0]).toContain("médica veterinária há 3 anos");
  });

  it("exibe nome completo e CRMV, autorizados pela Dra. Julia (Manual de Publicidade)", () => {
    expect(site.professional.showRegistry).toBe(true);
    expect(site.professional.crmv).toBe("CRMV-GO nº 12103");
    expect(site.fullName).toBe("Anna Julia de Lima Lopes");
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
    expect(site.services.info.area.summary).toBe("Consulta: Goiânia e região");
    expect(site.services.info.area.details).toEqual(["Pet sitter: somente em Goiânia"]);
    expect(site.services.info.species.summary).toBe("Cães e gatos");
    expect(site.services.info.pricing.summary).toBe("Valores sob consulta pelo WhatsApp");
    expect(site.services.info.pricing.details).toEqual([
      "Dinheiro, Pix ou cartão de crédito, à vista ou parcelado",
      "Também por link de pagamento",
    ]);
  });

  it("não cita animais silvestres (ela não atende) nem consultas na região metropolitana", () => {
    const text = JSON.stringify(site).toLowerCase();
    expect(text).not.toContain("silvestre");
    expect(text).not.toContain("metropolitana");
  });

  it("usa o Instagram @vet.julialopes, sem voltar ao perfil anterior", () => {
    expect(site.contact.instagramHandle).toBe("vet.julialopes");
    expect(site.contact.instagramUrl).toBe("https://www.instagram.com/vet.julialopes/");
    expect(JSON.stringify(site)).not.toContain("medvet");
  });

  it("não volta a orientação para procurar atendimento, retirada pela Dra. Julia", () => {
    expect(JSON.stringify(site)).not.toContain("Orientação para procurar");
  });
});

describe("novo foco: consulta domiciliar (26/12/2026)", () => {
  it("a consulta domiciliar é o serviço principal, antes do pet sitter", () => {
    expect(site.consultation.title).toBe("Consulta domiciliar");
    expect(site.nav[0].href).toBe("#consulta");
    expect(site.seo.title).toContain("veterinária a domicílio");
  });

  it("a consulta inclui só os itens confirmados", () => {
    expect(site.consultation.includes).toEqual([
      "Consulta clínica e exame físico",
      "Vacinação",
      "Coleta de exames para laboratório",
      "Exames de imagem: ultrassom e raio X",
      "Aplicação de medicação e curativos",
    ]);
  });

  it("não anuncia preços de procedimentos", () => {
    expect(JSON.stringify(site)).not.toMatch(/R\$\s?\d/);
  });
});

describe("revisão do gerente (26/12/2026)", () => {
  it("só a área segue marcada na prévia; os textos aprovados não têm mais aviso", () => {
    const approved = ["hero", "consultation", "includes", "about", "petSitter", "emergency", "why"] as const;
    for (const a of approved) expect(site.review.pendingApproval[a]).toBeNull();
    expect(site.review.pendingApproval.area).toBeTruthy();
  });

  it("o CRMV saiu de análise depois da autorização dela", () => {
    expect(site.review.registryPending).toBe(false);
  });

  it("não anuncia desconto, gratuidade ou promoção", () => {
    expect(JSON.stringify(site).toLowerCase()).not.toMatch(/desconto|grátis|gratuit|promoç/);
  });
});

describe("respostas complementares da Dra. Julia (26/12/2026)", () => {
  it("usa a grafia Dra. Julia, sem acento, em todo o conteúdo", () => {
    expect(site.name).toBe("Dra. Julia Lopes");
    expect(site.firstName).toBe("Dra. Julia");
    expect(site.about.title).toBe("Prazer, eu sou a Dra. Julia.");
    expect(JSON.stringify(site)).not.toContain("Júlia");
  });

  it("mostra no pet sitter o texto de emergências aprovado", () => {
    expect(site.services.emergency).toContain("aviso o tutor na hora");
    expect(site.services.emergency).toContain("combinado à parte");
  });

  it("mantém o domínio provisório até o registro pela Dra. Julia", () => {
    expect(site.url).toBe(PROVISIONAL_URL);
  });
});

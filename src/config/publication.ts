/**
 * MODOS DO SITE E TRAVA DE PUBLICAÇÃO
 * ---------------------------------------------------------------
 * development  `npm run dev`            nunca bloqueia; mostra marcadores de revisão
 * preview      prévias (Vercel preview,  nunca bloqueia; mostra marcadores de revisão
 *              STATIC_PREVIEW=1, build local)
 * production   Vercel produção ou        BLOQUEIA o build enquanto houver pendências;
 *              SITE_MODE=production       campos vazios ficam ocultos
 *
 * Marcadores de revisão: campos comerciais vazios aparecem como "[Área de atendimento]",
 * para aprovar o layout sem inventar dados. Podem ser desligados com SITE_REVIEW_MARKERS=0.
 */

import { PROVISIONAL_URL, site, type Confirmations } from "./site";

export type SiteMode = "development" | "preview" | "production";

type Env = Record<string, string | undefined>;

export function resolveMode(env: Env = process.env): SiteMode {
  const explicit = env.SITE_MODE;
  if (explicit === "development" || explicit === "preview" || explicit === "production") return explicit;
  if (env.VERCEL_ENV === "production") return "production";
  if (env.VERCEL_ENV === "preview" || env.STATIC_PREVIEW === "1") return "preview";
  if (env.NODE_ENV === "development") return "development";
  // Build local sem indicação explícita: tratado como prévia (nunca bloqueia).
  return "preview";
}

export function reviewMarkersEnabled(mode: SiteMode, env: Env = process.env): boolean {
  if (mode === "production") return false;
  return env.SITE_REVIEW_MARKERS !== "0";
}

const confirmationLabels: Record<keyof Confirmations, string> = {
  textoSobre: 'Texto da seção "Sobre" ainda não aprovado pela Dra. Julia',
  itensDosServicos: "Itens incluídos em cada serviço ainda não aprovados",
  escopoVeterinario: "Textos da consulta domiciliar ainda não aprovados",
  informacoesComerciais: "Formação, experiência, CRMV, área, horários e preços ainda não revisados",
  contatos: "WhatsApp e Instagram ainda não confirmados pela Dra. Julia",
  autorizacaoDasFotos: "Autorização de uso das fotos ainda não registrada",
  fotosDefinitivas: "Fotos definitivas ainda não aplicadas",
};

/** Lista do que impede a publicação em produção. Vazia = liberado. */
export function publicationIssues(config: Pick<typeof site, "url" | "confirmations"> = site): string[] {
  const issues: string[] = [];
  if (config.url === PROVISIONAL_URL) issues.push("Domínio definitivo não configurado (site.url ainda é o provisório)");
  for (const [key, ok] of Object.entries(config.confirmations) as [keyof Confirmations, boolean][]) {
    if (!ok) issues.push(confirmationLabels[key]);
  }
  return issues;
}

/** Interrompe o build de produção se houver pendências. Em desenvolvimento e prévia, não faz nada. */
export function assertPublishable(mode: SiteMode, config: Pick<typeof site, "url" | "confirmations"> = site): void {
  if (mode !== "production") return;
  const issues = publicationIssues(config);
  if (issues.length === 0) return;
  throw new Error(
    [
      "",
      "PUBLICAÇÃO BLOQUEADA: a versão de produção ainda tem pendências.",
      ...issues.map((i) => `  - ${i}`),
      "",
      "Resolva os itens em src/config/site.ts (ver CONTEUDO.md).",
      "Prévias continuam liberadas: npm run build:previa",
      "",
    ].join("\n"),
  );
}

export const siteMode = resolveMode();
export const showReviewMarkers = reviewMarkersEnabled(siteMode);

import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { allServices, nameVars, serviceOptions, site, whatsappLink } from "./site";
import { fill } from "@/lib/text";

/** Todos os textos (strings) da configuração, com o caminho de cada um */
function strings(value: unknown, at = "site"): [string, string][] {
  if (typeof value === "string") return [[at, value]];
  if (Array.isArray(value)) return value.flatMap((v, i) => strings(v, `${at}[${i}]`));
  if (value && typeof value === "object") return Object.entries(value).flatMap(([k, v]) => strings(v, `${at}.${k}`));
  return [];
}

function filesUnder(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = path.join(dir, f);
    return statSync(p).isDirectory() ? filesUnder(p) : [p];
  });
}

const VARS = ["name", "firstName", "service", "pet", "phone", "count", "handle"];

describe("textos centralizados", () => {
  it("só usam variáveis conhecidas nos modelos", () => {
    const unknown = strings(site)
      .flatMap(([at, s]) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => `${at}: {${m[1]}}`))
      .filter((v) => !VARS.some((k) => v.endsWith(`{${k}}`)));
    expect(unknown).toEqual([]);
  });

  it("não deixam o nome da profissional escrito direto nos componentes", () => {
    const code = filesUnder(path.join(process.cwd(), "src"))
      .filter(
        (f) => /\.(tsx?|css)$/.test(f) && !f.includes("/config/") && !/\.test\.tsx?$/.test(f) && !f.endsWith("text.ts"),
      )
      .filter((f) => readFileSync(f, "utf8").includes(site.firstName));
    expect(code).toEqual([]);
  });

  it("preenchem o nome nas mensagens do WhatsApp", () => {
    expect(fill(site.ui.services.whatsappMessage, { ...nameVars, service: "passeios" })).toBe(
      "Olá, Dra. Julia! Vim pelo site e gostaria de saber mais sobre passeios.",
    );
    expect(decodeURIComponent(whatsappLink().split("text=")[1])).toBe(
      "Olá, Dra. Julia! Vim pelo site e gostaria de saber mais sobre os atendimentos.",
    );
    expect(fill(site.ui.consultation.whatsappMessage, nameVars)).toBe(
      "Olá, Dra. Julia! Vim pelo site e gostaria de agendar uma consulta domiciliar.",
    );
  });
});

describe("serviços como fonte única", () => {
  it("o formulário oferece a consulta primeiro, depois o pet sitter, mais a opção de indecisão", () => {
    expect(serviceOptions).toEqual([
      "Consulta domiciliar",
      ...site.services.items.map((s) => s.title),
      site.form.serviceUndecided,
    ]);
  });

  it("não há serviços com o mesmo id ou título", () => {
    const ids = allServices.map((s) => s.id);
    const titles = allServices.map((s) => s.title);
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(titles).size).toBe(titles.length);
  });
});

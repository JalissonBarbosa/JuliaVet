/**
 * Lista o que ainda impede a publicação em produção, sem rodar o build.
 * Uso: npm run publicacao:verificar
 */
import { publicationIssues } from "../src/config/publication";

const issues = publicationIssues();

if (issues.length === 0) {
  console.log("Publicação liberada: nenhuma pendência encontrada.");
} else {
  console.log(`Publicação bloqueada: ${issues.length} pendência(s).\n`);
  for (const issue of issues) console.log(`  - ${issue}`);
  console.log("\nResolva os itens em src/config/site.ts (ver CONTEUDO.md).");
  process.exitCode = 1;
}

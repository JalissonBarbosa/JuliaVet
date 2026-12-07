/**
 * Preenche modelos de texto da configuração.
 * Ex.: fill("Olá, {firstName}!", { firstName: "Júlia" }) → "Olá, Júlia!"
 * Chaves sem valor ficam como estão, para o erro aparecer na revisão.
 */
export function fill(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in vars ? String(vars[key]) : match));
}

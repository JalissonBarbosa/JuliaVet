# Guia de conteúdo

Todos os textos e informações comerciais do site ficam em **`src/config/site.ts`**.
Os componentes não têm texto próprio: para mudar qualquer frase, edite só esse arquivo.
As fotos têm guia próprio: [`FOTOS.md`](FOTOS.md).

## Regra principal

**Preencha somente com informações confirmadas pela Dra. Julia.** Campo vazio não é erro:
no site publicado, ele simplesmente não aparece.

## Onde fica cada informação

| Informação | Caminho em `site.ts` | Onde aparece | Situação |
| --- | --- | --- | --- |
| Nome, cargo e primeiro nome | `name`, `fullName`, `personName`, `honorific`, `role`, `profession`, `firstName` | Cabeçalho, rodapé, mensagens, dados para o Google | "Dra. Julia Lopes" no site; nome completo "Anna Julia de Lima Lopes" junto do CRMV (questionário complementar, 26/12/2026) |
| Domínio do site | `url` | SEO, sitemap | Provisório. Ela escolheu drajulialopes.vet.br; trocar só depois do registro em nome dela e da configuração na Vercel |
| WhatsApp e Instagram | `contact` | Botões, contato, rodapé | WhatsApp confirmado; Instagram @vet.julialopes (questionário, 9.2) |
| Apresentação profissional | `about.title`, `about.paragraphs` | Seção "Sobre" | Aprovada por ela em 26/12/2026 (atualizar o número de anos quando mudar) |
| Formação | `professional.education`, `professional.showEducation` | "Sobre", abaixo do texto | Fora do site, a pedido dela (`showEducation: false`) |
| Experiência | `professional.experience`, `professional.showExperience` | "Sobre", abaixo do texto | Citada no texto do "Sobre"; item separado oculto (`showExperience: false`) |
| Registro (CRMV) | `professional.crmv`, `professional.showRegistry` | "Sobre", rodapé e dados para o Google | "CRMV-GO nº 12103", exibição autorizada por ela (questionário complementar 1.3), conforme o Manual de Publicidade do CFMV |
| Consulta domiciliar (serviço principal) | `consultation` | Hero, seção escura "Consulta domiciliar", formulário, WhatsApp | Textos e itens aprovados por ela em 26/12/2026; ultrassom e raio X feitos em casa |
| Pet sitter (serviço secundário) | `services.items`, `services.emergency` | Seção "Também sou pet sitter", hero, formulário, WhatsApp | Aprovados por ela, incluindo o nome "Visitas de pet sitter" e o texto de emergências; não atende animais silvestres |
| Área de atendimento | `services.info.area` | Bloco "Como agendar" da consulta | Consulta: Goiânia e região; pet sitter: só Goiânia. Pendente: lista de municípios da consulta |
| Animais atendidos | `services.info.species` | Bloco "Como agendar" da consulta | "Cães e gatos" (questionário complementar 3.6) |
| Horários | `services.info.hours` | Bloco "Como agendar" da consulta | Oculto por decisão dela (`hidden: true`) |
| Preços e condições | `services.info.pricing` | Bloco "Como agendar" da consulta | Valores sob consulta; dinheiro, Pix ou cartão de crédito, à vista ou parcelado, também por link (26/12/2026) |
| Textos de botões, formulário, avisos | `ui` | Todo o site | Definidos pela equipe |

### Exemplos de preenchimento

Os valores abaixo são **apenas ilustrativos do formato**, não dados reais:

```ts
professional: {
  crmv: "CRMV-GO 0000",
  showRegistry: true, // só com autorização dela
  education: [{ title: "Medicina Veterinária", institution: "Nome da instituição", year: "0000" }],
  experience: "Uma ou duas frases aprovadas por ela.",
},

services.info.area = { summary: "Frase curta sobre a região atendida", details: ["Linha opcional"] }
services.info.hours = { summary: "Frase curta sobre dias e horários", details: [] }
services.info.pricing = { summary: "Ex.: valores informados pelo WhatsApp", details: ["Forma de pagamento", "Cancelamento"] }
```

- `summary: null` esconde o bloco. Os blocos da faixa aparecem só quando têm `summary`.
- `hidden: true` marca um bloco oculto **por decisão da cliente**: ele não aparece nem como marcador na prévia.
- `showRegistry: false` impede que o CRMV apareça (rodapé, "Sobre" e dados para o Google), mesmo preenchido.
- `showEducation: false` e `showExperience: false` fazem o mesmo com formação e experiência: não aparecem nem como marcador.
- Se nenhum dos três estiver preenchido, a lista do bloco "Como agendar" some.
- Divulgação de formação e títulos deve ser exata (Resolução CFMV nº 1.649/2025).
- Não publicar valores de procedimentos clínicos: o pet sitter não inclui atendimento clínico.

### Serviços: fonte única

Os serviços ficam só em `services.items`. O cartão do hero, as opções do formulário e as mensagens
do WhatsApp leem essa lista. Para renomear ou acrescentar um serviço, edite apenas ali.
Ícones disponíveis: `src/components/ui/icons.tsx`.

### Variáveis nos textos

Alguns textos aceitam variáveis entre chaves, preenchidas automaticamente:

| Variável | Valor |
| --- | --- |
| `{name}` | Nome completo (`name`) |
| `{firstName}` | Primeiro nome (`firstName`) |
| `{service}` | Nome do serviço, em minúsculas |
| `{pet}` | Nome do animal informado no formulário |
| `{phone}` | WhatsApp formatado |
| `{count}` | Quantidade (ex.: campos com erro) |
| `{handle}` | Usuário do Instagram |

Um teste automático falha se algum texto usar uma variável que não existe.

## Marcadores de revisão na prévia (26/12/2026)

Por diretriz do gerente, a prévia identifica os textos que aguardam a Dra. Julia. Eles ficam em `review.pendingApproval`, em `site.ts`:

- cada chave (`hero`, `consultation`, `includes`, `area`, `about`, `petSitter`, `emergency`, `why`) mostra um aviso tracejado na seção correspondente;
- quando ela aprovar um texto, troque o valor da chave por `null` e o aviso some;
- `review.registryPending: true` mostra, no lugar do CRMV, o aviso "CRMV: exibição em análise". A decisão sobre exibir o CRMV depende da revisão do Manual de Publicidade;
- os avisos nunca aparecem na produção, e `SITE_REVIEW_MARKERS=0` os esconde na prévia.

## Modos do site e trava de publicação

| Modo | Como é ativado | Marcadores de revisão | Trava |
| --- | --- | --- | --- |
| Desenvolvimento | `npm run dev` | Sim | Nunca bloqueia |
| Prévia | `npm run build:previa`, `npm run build:previa-estatica`, prévias da Vercel, `npm run build` local | Sim | Nunca bloqueia |
| Produção | Deploy de produção da Vercel, `npm run build:producao` | Não | **Bloqueia** enquanto houver pendência |

- **Marcadores de revisão:** campos comerciais vazios aparecem como `[Área de atendimento]`, `[Formação]` etc.
  Servem para aprovar o layout sem inventar dados. Para ver a prévia como ficará publicada,
  use `SITE_REVIEW_MARKERS=0`.
- **Forçar um modo:** `SITE_MODE=development | preview | production`.

### O que a trava verifica

A produção só é gerada quando `url` não é mais o domínio provisório e todos os itens de
`confirmations` estão como `true`:

| Item | Marcar `true` quando |
| --- | --- |
| `textoSobre` | A Dra. Julia aprovar o texto do "Sobre" |
| `itensDosServicos` | A Dra. Julia aprovar os itens de cada serviço |
| `escopoVeterinario` | A Dra. Julia aprovar "o que acrescenta" e "o que não faz parte" |
| `informacoesComerciais` | Formação, experiência, CRMV, área, horários e preços estiverem revisados (vazios só por decisão dela) |
| `contatos` | A Dra. Julia confirmar WhatsApp e Instagram |
| `autorizacaoDasFotos` | Houver autorização de uso das fotos dela e dos animais e tutores |
| `fotosDefinitivas` | As fotos definitivas forem aplicadas (última etapa) |

Para ver as pendências sem rodar o build: `npm run publicacao:verificar`.

## Depois de editar

```bash
npm test                     # 72 testes, incluindo consistência do conteúdo
npm run typecheck && npm run lint
npm run dev                  # conferir no navegador (celular e computador)
npm run publicacao:verificar # o que ainda falta para publicar
```

# Site Pet Sitter — Júlia Lopes

Landing page institucional para os serviços de pet sitter da médica veterinária Júlia Lopes.

## Tecnologias

- Next.js 16 (App Router, páginas estáticas) + React 19 + TypeScript
- Tailwind CSS 4
- Lucide Icons
- Fontes locais via Fontsource: Young Serif (títulos) e Figtree (texto)
- Vitest (testes da validação e da mensagem do WhatsApp)

## Rodar localmente

Requisitos: Node.js 20.9 ou superior.

```bash
npm install
npm run dev        # http://localhost:3000
```

Outros comandos:

```bash
npm run build      # build de produção
npm start          # servir o build
npm run lint       # ESLint
npm run typecheck  # TypeScript
npm run format     # Prettier
npm test           # testes
```

## Publicar na Vercel

1. Envie o projeto para um repositório no GitHub.
2. Na Vercel, importe o repositório (o framework Next.js é detectado sozinho).
3. Depois de definir o domínio, atualize `url` em `src/config/site.ts`.

## Onde editar o conteúdo

Todos os textos ficam em **`src/config/site.ts`**: contatos, textos de cada seção, serviços, opções do formulário e textos de interface (botões, rótulos, mensagens do WhatsApp, avisos), no bloco `ui`. Os componentes não têm texto próprio. Itens marcados com `PENDENTE` dependem de confirmação.

### Trocar as fotos temporárias

As fotos ficam em **`src/config/images.ts`**, uma entrada por espaço (hero, sobre, visitas, passeios e galeria),
com função e proporção indicadas. O passo a passo, os tamanhos e as dicas de enquadramento estão em **`FOTOS.md`**.

As imagens são otimizadas automaticamente pelo `next/image` (AVIF/WebP e tamanhos responsivos).
Os SVGs temporários são gerados por `node scripts/generate-placeholders.mjs`.

## Estrutura

```
src/
  app/            layout (SEO, JSON-LD), página, sitemap, robots, ícone, estilos globais
  config/site.ts  todos os textos e dados editáveis (serviços são fonte única)
  config/images.ts espaços de fotografia (função, proporção, enquadramento)
  lib/whatsapp.ts validação, máscara de telefone e mensagem do WhatsApp (+ testes)
  lib/text.ts     preenchimento de variáveis nos textos ({firstName}, {service}…)
  components/
    layout/       Header, Footer, MobileCtaBar
    sections/     Hero, About, VetEye, Services, WhyChoose, Gallery, Contact
    forms/        ContactForm
    ui/           Button, OrganicImage, SectionHeading, ícones
public/images/  hero/, sobre/, servicos/, galeria/ (fotos em uso + ilustrações de reserva)
fotos-originais/ arquivos originais recebidos, sem alteração (não publicados)
```

## Prévia estática (opcional)

`STATIC_PREVIEW=1 npm run build` gera a pasta `out/` com HTML estático, útil para prévias fora da Vercel. Não é necessário para o deploy.

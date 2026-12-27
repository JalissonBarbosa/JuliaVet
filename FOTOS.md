# Guia de fotografias

As fotos do site ficam configuradas em um único arquivo: **`src/config/images.ts`**.
Os componentes nunca apontam para uma foto diretamente; por isso, trocar uma imagem não exige mexer na arquitetura.

## Fotos em uso (versão de demonstração, Fase 03)

As fotos atuais são provisórias e servem para a apresentação da proposta.

| Seção | Arquivo no site | Original (sem alteração) | Proporção exibida | Enquadramento (`position`) |
| --- | --- | --- | --- | --- |
| Hero | `public/images/hero/hero.jpg` | `fotos-originais/1000434146.png` | 4:5 vertical | `50% 8%` |
| Sobre a profissional | `public/images/sobre/sobre.jpg` | `fotos-originais/1000434482.jpg` | 4:5 vertical | `50% 30%` |
| Visitas de pet sitter | `public/images/servicos/visitas.jpg` | `fotos-originais/1000434688.jpg` | 3:2 horizontal | `50% 52%` |
| Passeios | `public/images/servicos/passeios.jpg` | `fotos-originais/1000434429.jpg` | 3:2 horizontal | `50% 33%` |
| Galeria 1 | `public/images/galeria/galeria-01.jpg` | `fotos-originais/1000437037.jpg` | 4:5 vertical | `50% 4%` |
| Galeria 2 | `public/images/galeria/galeria-02.jpg` | `fotos-originais/1000434415.jpg` | 4:5 vertical | `50% 22%` |
| Galeria 3 | `public/images/galeria/galeria-03.jpg` | `fotos-originais/1000416783.jpg` | 4:5 vertical | `50% 32%` |

- Os JPGs do site são cópias idênticas dos originais. O hero veio em PNG (2,7 MB) e foi convertido para JPG de alta
  qualidade (q92, sem subamostragem de cor), na mesma resolução, sem filtros nem retoques.
- O corte é feito só por CSS (`object-fit: cover` + `object-position`). Os arquivos não foram recortados.
- Na Vercel, o Next.js gera versões AVIF/WebP em vários tamanhos automaticamente.
- `fotos-originais/1000433563.jpg` foi recebida e não está em uso: a pessoa da foto não é a Dra. Julia e a bandana mostra
  um personagem da Disney.

## Espaços livres

- **Galeria 4 e 5** (`galeria-04.jpg`, `galeria-05.jpg`): ainda sem foto. A galeria se adapta à quantidade:
  com menos de 5 fotos, elas aparecem lado a lado na vertical; com 5 ou mais, a primeira vira destaque e as demais
  formam uma grade de quadrados.

## Recomendações para o ensaio definitivo

| Espaço | Proporção | Tamanho mínimo | O que mostrar |
| --- | --- | --- | --- |
| Hero | 4:5 vertical | 1200 × 1500 px | A Dra. Julia com um animal, ou um animal em destaque |
| Sobre | 4:5 vertical | 1200 × 1500 px | A Dra. Julia, de preferência com um animal |
| Visitas de pet sitter | 3:2 horizontal | 1500 × 1000 px | Animal em casa: comendo, brincando, recebendo carinho |
| Passeios | 3:2 horizontal | 1500 × 1000 px | Cão na guia, ao ar livre |
| Galeria | 4:5 vertical ou 1:1 | 1200 px no lado menor | Momentos reais com os animais |

Dicas:

- Prefira enviar os arquivos originais da câmera ou do celular, não pelo WhatsApp (que reduz a qualidade).
- Hero e Sobre usam recortes orgânicos que arredondam os cantos: deixe rosto e animal no centro, com folga nas bordas.
- Fotos horizontais rendem melhor nos cartões de serviço do que fotos verticais recortadas.
- Use apenas fotos com autorização dos tutores e das pessoas que aparecem.

## Como trocar uma foto

1. Guarde o arquivo original em `fotos-originais/` (ele não é publicado).
2. Copie a foto para a pasta da seção, com o nome da tabela (ex.: `public/images/hero/hero.jpg`).
   Se o nome ou a extensão mudarem, ajuste `src` em `src/config/images.ts`.
3. Atualize o `alt` com uma descrição do que aparece na foto.
4. Se algo importante ficar cortado, ajuste `position` (ex.: `"50% 20%"` mostra mais a parte de cima).
5. Para adicionar fotos à galeria, acrescente entradas em `gallery` no mesmo arquivo.
6. Rode `npm test` (confere se cada arquivo existe e tem descrição) e `npm run dev` para ver no celular e no computador.

As ilustrações temporárias (`.svg`) continuam nas pastas como reserva e podem ser recriadas com
`node scripts/generate-placeholders.mjs`.

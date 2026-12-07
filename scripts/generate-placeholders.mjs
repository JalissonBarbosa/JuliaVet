// Gera imagens temporárias (SVG) na paleta da marca.
// Uso: node scripts/generate-placeholders.mjs
import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const out = path.join(root, "public/images");

const C = { olive: "#657B50", light: "#DCE8C9", cream: "#FFF8EB", coral: "#EFA17F", graphite: "#343B32" };

async function iconPaths(name) {
  const mod = await import(path.join(root, `node_modules/lucide-react/dist/esm/icons/${name}.mjs`));
  return mod.__iconData.node
    .map(([tag, attrs]) => {
      const a = Object.entries(attrs).filter(([k]) => k !== "key").map(([k, v]) => `${k}="${v}"`).join(" ");
      return `<${tag} ${a}/>`;
    })
    .join("");
}

// Caminhos e proporções espelham src/config/images.ts
const specs = [
  { file: "hero/hero", w: 1200, h: 1500, bg: C.olive, blob: "#7A9163", icon: "dog", ink: C.cream },
  { file: "sobre/sobre", w: 1200, h: 1500, bg: C.coral, blob: C.cream, icon: "heart-handshake", ink: C.graphite },
  { file: "servicos/visitas", w: 1500, h: 1000, bg: C.cream, blob: C.light, icon: "cat", ink: C.olive },
  { file: "servicos/passeios", w: 1500, h: 1000, bg: C.olive, blob: "#7A9163", icon: "footprints", ink: C.cream },
  { file: "galeria/galeria-01", w: 1200, h: 1200, bg: C.light, blob: C.cream, icon: "dog", ink: C.olive },
  { file: "galeria/galeria-02", w: 1200, h: 1200, bg: C.coral, blob: "#F4B89C", icon: "cat", ink: C.graphite },
  { file: "galeria/galeria-03", w: 1200, h: 1200, bg: C.graphite, blob: "#4A5446", icon: "paw-print", ink: C.cream },
  { file: "galeria/galeria-04", w: 1200, h: 1200, bg: "#F8DCCB", blob: C.cream, icon: "bone", ink: C.olive },
  { file: "galeria/galeria-05", w: 1200, h: 1200, bg: C.olive, blob: "#7A9163", icon: "leaf", ink: C.cream },
];

for (const s of specs) {
  const paths = await iconPaths(s.icon);
  const m = Math.min(s.w, s.h);
  const iconSize = m * 0.22;
  const ix = s.w / 2 - iconSize / 2;
  const iy = s.h / 2 - iconSize / 2 - m * 0.04;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${s.w}" height="${s.h}" viewBox="0 0 ${s.w} ${s.h}" role="img" aria-label="Foto em breve">
<rect width="100%" height="100%" fill="${s.bg}"/>
<circle cx="${s.w / 2}" cy="${iy + iconSize / 2}" r="${iconSize * 0.95}" fill="${s.blob}"/>
<g transform="translate(${ix} ${iy}) scale(${iconSize / 24})" fill="none" stroke="${s.ink}" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">${paths}</g>
<text x="50%" y="${iy + iconSize / 2 + iconSize * 0.95 + m * 0.07}" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="${m * 0.04}" fill="${s.ink}" opacity="0.85">Foto em breve</text>
</svg>`;
  const file = path.join(out, `${s.file}.svg`);
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, svg);
}
console.log(`${specs.length} placeholders gerados em ${out}`);

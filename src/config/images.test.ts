import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { images, type ImageSlot } from "./images";

const slots: [string, ImageSlot][] = [
  ["hero", images.hero],
  ["about", images.about],
  ["visitas", images.visitas],
  ["passeios", images.passeios],
  ...images.gallery.map((g, i): [string, ImageSlot] => [`galeria ${i + 1}`, g]),
];

describe("espaços de fotografia", () => {
  it.each(slots)("%s aponta para um arquivo que existe em public/", (_, slot) => {
    expect(existsSync(path.join(process.cwd(), "public", slot.src))).toBe(true);
  });

  it.each(slots)("%s tem texto alternativo descritivo", (_, slot) => {
    expect(slot.alt.trim().length).toBeGreaterThan(15);
  });

  it("não repete a mesma foto em dois espaços", () => {
    const srcs = slots.map(([, s]) => s.src);
    expect(new Set(srcs).size).toBe(srcs.length);
  });
});

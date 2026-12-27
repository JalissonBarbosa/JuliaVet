/**
 * ESPAÇOS DE FOTOGRAFIA
 * ---------------------------------------------------------------
 * Cada espaço tem uma função, uma proporção e um arquivo próprio.
 * Para trocar uma imagem temporária pela foto real:
 *   1. salve a foto na pasta indicada (ex.: public/images/hero/hero.jpg);
 *   2. altere `src` e `alt` abaixo;
 *   3. se o rosto ou o animal ficar cortado, ajuste `position`
 *      (ex.: "50% 30%" sobe o enquadramento).
 *
 * Guia completo: FOTOS.md, na raiz do projeto.
 */

export type ImageAsset = {
  src: string;
  alt: string;
  /** Enquadramento (CSS object-position). Padrão: "50% 50%". */
  position?: string;
};

export type ImageSlot = ImageAsset & {
  /** Função do espaço, para referência */
  role: string;
  /** Proporção recomendada (largura:altura) */
  ratio: "4:5" | "3:2" | "1:1";
};

export const images = {
  hero: {
    role: "Hero: primeira foto do site. Ideal: a Dra. Julia com um animal, ou um animal em destaque.",
    ratio: "4:5",
    // Origem: fotos-originais/1000434146.png (convertida para JPG q92, mesma resolução)
    src: "/images/hero/hero.jpg",
    alt: "Cachorro preto e branco de pelo fofo, com bandana natalina, inclinando a cabeça para a câmera",
    position: "50% 8%",
  },
  about: {
    role: "Sobre a profissional: foto da Dra. Julia, de preferência com um animal.",
    ratio: "4:5",
    // Origem: fotos-originais/1000434482.jpg
    src: "/images/sobre/sobre.jpg",
    alt: "Dra. Julia Lopes, médica veterinária, segurando no colo um cachorro de focinho grisalho",
    position: "50% 30%",
  },
  visitas: {
    role: "Serviço de visitas domiciliares: animal em casa, sendo alimentado, brincando ou recebendo carinho.",
    ratio: "4:5",
    // Origem: fotos-originais/2026-12-27-gato-bengal.jpg (enviada pelo responsável do projeto em 27/12/2026)
    src: "/images/servicos/visitas.jpg",
    alt: "Gato bengal de pelagem laranja e listrada deitado no chão de casa, olhando para o lado",
    position: "50% 52%",
  },
  passeios: {
    role: "Serviço de passeios: cão na guia, ao ar livre, de preferência com a Dra. Julia.",
    ratio: "4:5",
    // Origem: fotos-originais/1000434429.jpg
    src: "/images/servicos/passeios.jpg",
    alt: "Dachshund de focinho grisalho com bandana rosa, ao ar livre",
    position: "50% 40%",
  },
  /**
   * Galeria: a grade se adapta à quantidade de fotos.
   * Com 5 ou mais, a primeira aparece em destaque (2×2) e as demais em quadrados.
   * Com menos de 5, as fotos aparecem lado a lado em formato vertical (4:5).
   */
  gallery: [
    {
      role: "Galeria 1",
      ratio: "4:5",
      // Origem: fotos-originais/2026-12-27-cachorro-camiseta-rosa.jpg (enviada em 27/12/2026)
      src: "/images/galeria/galeria-01.jpg",
      alt: "Cachorrinho de pelo claro com camiseta rosa estampada de patinhas, deitado no colo",
      position: "50% 38%",
    },
    {
      role: "Galeria 2",
      ratio: "4:5",
      // Origem: fotos-originais/2026-12-27-tutora-gato-bengal.jpg (enviada em 27/12/2026)
      src: "/images/galeria/galeria-02.jpg",
      alt: "Gato bengal de pelagem pintada recebendo carinho no colo de uma mulher de óculos",
      position: "50% 50%",
    },
    {
      role: "Galeria 3",
      ratio: "4:5",
      // Origem: fotos-originais/1000416783.jpg
      src: "/images/galeria/galeria-03.jpg",
      alt: "Gato malhado e branco sentado sobre uma bancada de cozinha",
      position: "50% 32%",
    },
    // Espaços livres: galeria-04.jpg e galeria-05.jpg (ver FOTOS.md).
  ],
} satisfies {
  hero: ImageSlot;
  about: ImageSlot;
  visitas: ImageSlot;
  passeios: ImageSlot;
  gallery: ImageSlot[];
};

/**
 * CONFIGURAÇÃO CENTRAL DO SITE
 * ---------------------------------------------------------------
 * Todos os dados de contato e textos editáveis. As fotos ficam em images.ts
 * ficam aqui. Para atualizar o site, edite apenas este arquivo.
 *
 * Itens marcados com "PENDENTE" dependem de confirmação da Júlia.
 */

import { images } from "./images";

export type { ImageAsset } from "./images";

export type ServiceId = "visitas" | "passeios";

export const site = {
  /** PENDENTE: substituir pelo domínio final na Vercel */
  url: "https://julialopes-petsitter.vercel.app",
  name: "Júlia Lopes",
  role: "Médica veterinária e pet sitter",
  locale: "pt_BR",

  seo: {
    title: "Júlia Lopes | Pet sitter e médica veterinária",
    description:
      "Visitas domiciliares e passeios para cães e gatos com o olhar atento de uma médica veterinária. Cuidado individualizado, respeito à rotina e carinho.",
    keywords: [
      "pet sitter",
      "médica veterinária",
      "visitas domiciliares para pets",
      "passeio com cães",
      "cuidado de gatos em casa",
    ],
  },

  contact: {
    /** Apenas dígitos, com código do país (55) e DDD */
    whatsappNumber: "5562983462008",
    whatsappDisplay: "(62) 98346-2008",
    whatsappGreeting: "Olá, Júlia! Vim pelo site e gostaria de saber mais sobre o pet sitter.",
    instagramHandle: "medvet.julialopes",
    instagramUrl: "https://www.instagram.com/medvet.julialopes/",
  },

  nav: [
    { label: "Sobre", href: "#sobre" },
    { label: "Serviços", href: "#servicos" },
    { label: "Galeria", href: "#galeria" },
    { label: "Contato", href: "#contato" },
  ],

  hero: {
    title: "Seu pet merece cuidado de quem entende de amor e saúde.",
    description:
      "Visitas domiciliares e passeios feitos por uma médica veterinária. Seu animal fica no ambiente que conhece, com a rotina respeitada e alguém atento ao bem-estar dele enquanto você está fora.",
    primaryCta: "Conversar no WhatsApp",
    secondaryCta: "Solicitar atendimento",
    /** Destaques curtos exibidos abaixo dos botões (fatos do posicionamento, sem promessas) */
    highlights: ["Médica veterinária", "Cuidado no ambiente do seu pet", "Atendimento individualizado"],
    image: images.hero,
  },

  about: {
    title: "Prazer, eu sou a Júlia.",
    /** PENDENTE: revisar com a Júlia. Não incluir formação, anos de experiência ou registros sem confirmação. */
    paragraphs: [
      "Sou médica veterinária e escolhi trabalhar perto dos animais também fora do consultório. Como pet sitter, levo para dentro da sua casa o mesmo cuidado e a mesma atenção que aprendi na formação.",
      "Cada animal tem seu jeito, seus horários e suas manias. Antes do primeiro atendimento, conversamos sobre a rotina do seu pet para que a sua ausência mude o mínimo possível o dia dele.",
    ],
    image: images.about,
  },

  vetEye: {
    title: "O olhar veterinário faz diferença no dia a dia.",
    intro:
      "A formação em Medicina Veterinária ajuda a perceber detalhes que passam despercebidos: mudanças sutis de comportamento, apetite ou disposição.",
    points: [
      {
        icon: "eye",
        title: "Atenção aos sinais",
        text: "Apetite, hidratação, disposição e comportamento observados a cada visita.",
      },
      {
        icon: "hand-heart",
        title: "Manejo com calma",
        text: "Aproximação respeitosa, que considera o temperamento e o nível de estresse de cada animal.",
      },
      {
        icon: "message-circle",
        title: "Comunicação clara",
        text: "Se algo parecer diferente do normal, você é avisado na hora, com informações objetivas.",
      },
    ],
    /** Deixa claro que o diferencial é o olhar, não o atendimento clínico */
    scope: {
      includesTitle: "O que o olhar veterinário acrescenta",
      includes: [
        "Observação atenta do bem-estar a cada visita ou passeio",
        "Aviso imediato ao tutor se algo parecer fora do normal",
        "Orientação para procurar atendimento veterinário quando for o caso",
      ],
      excludesTitle: "O que não faz parte do pet sitter",
      excludes: ["Consultas", "Diagnósticos", "Procedimentos clínicos"],
    },
  },

  services: {
    title: "Dois serviços, um mesmo cuidado.",
    intro:
      "Escolha o que faz sentido para a rotina do seu pet. Os detalhes de cada atendimento são combinados com você.",
    /** PENDENTE: confirmar com a Júlia os itens incluídos em cada serviço. */
    items: [
      {
        id: "visitas" as ServiceId,
        icon: "house",
        title: "Visitas domiciliares",
        summary: "Para quando você precisa se ausentar e quer que seu pet continue em casa, no ambiente dele.",
        includes: [
          "Alimentação e água fresca, conforme suas orientações",
          "Higiene do espaço, caixa de areia ou tapete higiênico",
          "Companhia, brincadeiras e carinho",
          "Atualizações sobre como foi a visita",
        ],
        image: images.visitas,
      },
      {
        id: "passeios" as ServiceId,
        icon: "footprints",
        title: "Passeios",
        summary: "Para gastar energia, explorar cheiros novos e manter a saúde física e emocional do seu cão.",
        includes: [
          "Ritmo adaptado à idade, ao porte e à energia do cão",
          "Condução segura, com atenção ao ambiente",
          "Cuidado com calor, hidratação e pausas",
          "Retorno sobre como foi o passeio",
        ],
        image: images.passeios,
      },
    ],
  },

  why: {
    title: "Por que escolher este atendimento?",
    items: [
      {
        icon: "paw-print",
        title: "Atendimento individualizado",
        text: "Um plano pensado para o seu animal, não um roteiro igual para todos.",
      },
      {
        icon: "calendar-heart",
        title: "Respeito à rotina",
        text: "Horários, alimentação e hábitos mantidos como o seu pet está acostumado.",
      },
      {
        icon: "heart",
        title: "Carinho de verdade",
        text: "Paciência e afeto para que ele se sinta seguro mesmo sem você por perto.",
      },
      {
        icon: "stethoscope",
        title: "Conhecimento veterinário",
        text: "Formação que ajuda a cuidar do bem-estar com mais segurança e atenção.",
      },
    ],
  },

  gallery: {
    title: "Momentos com quem a gente cuida.",
    intro: "Um pouco do dia a dia com os animais. Acompanhe mais no Instagram.",
    images: images.gallery,
  },

  contactSection: {
    title: "Vamos conversar sobre o seu pet?",
    intro:
      "Preencha os dados e sua mensagem chega organizada no WhatsApp da Júlia. Se preferir, fale direto pelo botão.",
    steps: [
      { title: "Preencha os dados", text: "Leva cerca de um minuto." },
      { title: "Confira no WhatsApp", text: "A mensagem abre pronta; você revisa e envia." },
      { title: "Combine os detalhes", text: "Rotina, datas e cuidados são acertados com a Júlia." },
    ],
  },

  form: {
    species: ["Cão", "Gato", "Outro"],
    services: ["Visitas domiciliares", "Passeios", "Ainda não sei"],
  },
} as const;

export const whatsappLink = (text: string = site.contact.whatsappGreeting) =>
  `https://wa.me/${site.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;

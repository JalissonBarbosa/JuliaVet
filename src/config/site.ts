/**
 * CONFIGURAÇÃO CENTRAL DO SITE
 * ---------------------------------------------------------------
 * Todos os textos, contatos e informações comerciais ficam neste arquivo.
 * As fotos ficam em images.ts. Os componentes apenas leem estes dados.
 *
 * Itens marcados com "PENDENTE" dependem de confirmação da Dra. Julia.
 * Guia de edição: CONTEUDO.md, na raiz do projeto.
 *
 * Modelos de texto aceitam variáveis entre chaves, preenchidas pelo site:
 *   {name}       nome completo        {firstName} primeiro nome
 *   {service}    nome do serviço      {pet}       nome do animal
 *   {phone}      WhatsApp formatado   {count}     quantidade
 */

import { fill } from "@/lib/text";
import { images } from "./images";

export type { ImageAsset } from "./images";

export type ServiceId = "visitas" | "passeios";

/* ---------------------------------------------------------------
 * INFORMAÇÕES COMERCIAIS (Fase 04)
 * Tudo começa vazio. Campo vazio = bloco oculto no site publicado.
 * Preencha SOMENTE com informações confirmadas pela Dra. Julia.
 * ------------------------------------------------------------- */

export type Education = {
  /** Ex.: "Medicina Veterinária" */
  title: string;
  /** Ex.: nome da universidade */
  institution?: string;
  /** Ex.: "2020" */
  year?: string;
};

export type InfoBlock = {
  /** Frase curta exibida em destaque. Vazio (null) = bloco oculto. */
  summary: string | null;
  /** Linhas complementares, opcionais */
  details: string[];
  /** true = oculto por decisão da cliente: não aparece nem como marcador de revisão na prévia */
  hidden?: boolean;
};

export type Professional = {
  /** Ex.: "CRMV-GO 0000". Vazio = não exibido. */
  crmv: string | null;
  /** false = o CRMV não aparece no site (nem no rodapé, nem nos dados para o Google), mesmo se preenchido */
  showRegistry: boolean;
  /** Formação acadêmica e cursos que ela quiser divulgar */
  education: Education[];
  /** false = a formação não aparece no site, nem como marcador de revisão */
  showEducation: boolean;
  /** Experiência profissional, em uma ou duas frases */
  experience: string | null;
  /** false = o item "Experiência" não aparece no site, nem como marcador de revisão */
  showExperience: boolean;
};

export type ServiceInfo = {
  /** Área de atendimento (bairros, cidades, deslocamento) */
  area: InfoBlock;
  /** Dias, horários, antecedência para agendar */
  hours: InfoBlock;
  /** Política de preços e condições (pagamento, cancelamento) */
  pricing: InfoBlock;
};

/**
 * Respostas complementares da Dra. Julia (26/12/2026):
 * - Formação: ela pediu para não colocar no site. Manter vazio e oculto.
 * - Experiência: confirmada como "há 3 anos" e citada no texto do "Sobre"; o item separado fica oculto.
 * - CRMV: ela pediu para não exibir o número (questionário, item 3.6). Não gravar o número aqui.
 */
const professional: Professional = {
  crmv: null,
  showRegistry: false,
  education: [],
  showEducation: false,
  experience: null,
  showExperience: false,
};

/** Respostas do questionário da Dra. Julia (seções 6 a 8), aprovadas pelo gerente em 21/12/2026. */
const serviceInfo: ServiceInfo = {
  // 6.1 e 6.4. Região metropolitana (só consultas) fica fora desta versão, por decisão do gerente.
  area: { summary: "Goiânia", details: [] },
  // 7.6: a Dra. Julia pediu para não mostrar horários.
  hours: { summary: null, details: [], hidden: true },
  // 8.1, 8.4 e 8.6
  pricing: {
    summary: "Valores sob consulta pelo WhatsApp",
    details: ["Pagamento por Pix, dinheiro ou cartão de crédito parcelado"],
  },
};

/**
 * TRAVA DE PUBLICAÇÃO
 * Cada item precisa ser marcado como true, na aprovação final da Dra. Julia sobre a versão completa,
 * antes de gerar a versão de produção. Desenvolvimento e prévia não são bloqueados.
 */
export type Confirmations = {
  /** Texto da seção "Sobre" aprovado */
  textoSobre: boolean;
  /** Itens incluídos em cada serviço aprovados */
  itensDosServicos: boolean;
  /** Textos do escopo do olhar veterinário aprovados */
  escopoVeterinario: boolean;
  /** Formação, experiência, CRMV, área, horários e preços revisados (vazios só por decisão dela) */
  informacoesComerciais: boolean;
  /** WhatsApp e Instagram confirmados por ela */
  contatos: boolean;
  /** Autorização de uso da foto dela e das fotos de animais e tutores */
  autorizacaoDasFotos: boolean;
  /** Fotos definitivas aplicadas (última etapa do projeto) */
  fotosDefinitivas: boolean;
};

const confirmations: Confirmations = {
  textoSobre: false,
  itensDosServicos: false,
  escopoVeterinario: false,
  informacoesComerciais: false,
  contatos: false,
  autorizacaoDasFotos: false,
  fotosDefinitivas: false,
};

/** Domínio provisório: a trava impede publicar em produção com ele */
export const PROVISIONAL_URL = "https://julialopes-petsitter.vercel.app";

const services = [
  {
    id: "visitas" as ServiceId,
    icon: "house",
    title: "Visitas domiciliares",
    summary: "Para quando você precisa se ausentar e quer que seu pet continue em casa, no ambiente dele.",
    /** Aprovados pela Dra. Julia (questionário, seção 4). Animais silvestres: ela confirmou que não atende (26/12/2026). */
    includes: [
      "Alimentação e água fresca, conforme suas orientações",
      "Higiene do espaço, caixa de areia ou tapete higiênico",
      "Companhia, brincadeiras e carinho",
      "Atualizações sobre como foi a visita",
      "Administração de medicação já prescrita pelo veterinário do animal",
      "De uma a duas visitas por dia, conforme a necessidade do tutor",
    ],
    image: images.visitas,
  },
  {
    id: "passeios" as ServiceId,
    icon: "footprints",
    title: "Passeios",
    summary: "Para gastar energia, explorar cheiros novos e manter a saúde física e emocional do seu cão.",
    /** Aprovados pela Dra. Julia (questionário, seção 4). */
    includes: [
      "Ritmo adaptado à idade, ao porte e à energia do cão",
      "Condução segura, com atenção ao ambiente",
      "Cuidado com calor, hidratação e pausas",
      "Retorno sobre como foi o passeio",
    ],
    image: images.passeios,
  },
] as const;

export const site = {
  /**
   * PENDENTE: domínio definitivo. A Dra. Julia escolheu drajulialopes.vet.br (26/12/2026).
   * O registro é feito por ela, em nome dela; trocar este valor só depois do registro e da configuração na Vercel.
   */
  url: PROVISIONAL_URL as string,
  /** Grafia confirmada pela Dra. Julia em 26/12/2026: sem acento, com "Dra." */
  name: "Dra. Julia Lopes",
  /** Nome sem o tratamento, usado nos dados para o Google */
  personName: "Julia Lopes",
  honorific: "Dra.",
  /** Como o nome aparece nas mensagens ("Olá, Dra. Julia!") */
  firstName: "Dra. Julia",
  profession: "Médica veterinária",
  role: "Médica veterinária e pet sitter",
  locale: "pt_BR",

  seo: {
    title: "Dra. Julia Lopes | Pet sitter e médica veterinária",
    /** Nome usado nos dados estruturados do Google */
    businessName: "Dra. Julia Lopes | Pet sitter",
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
    whatsappGreeting: "Olá, {firstName}! Vim pelo site e gostaria de saber mais sobre o pet sitter.",
    /** @vet.julialopes: perfil informado pela Dra. Julia no questionário (9.2), adotado pelo gerente em 21/12/2026 */
    instagramHandle: "vet.julialopes",
    instagramUrl: "https://www.instagram.com/vet.julialopes/",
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
    /** Destaques curtos exibidos abaixo dos botões (fatos do posicionamento, sem promessas) */
    highlights: ["Médica veterinária", "Cuidado no ambiente do seu pet", "Atendimento individualizado"],
    image: images.hero,
  },

  about: {
    title: "Prazer, eu sou a Dra. Julia.",
    /**
     * Texto aprovado pela Dra. Julia no questionário (seção 2), com o tempo de experiência confirmado
     * em 26/12/2026 ("há 3 anos"). Atualizar o número de anos quando mudar.
     */
    paragraphs: [
      "Sou médica veterinária há 3 anos, com experiência em atendimento e cuidados emergenciais. Como pet sitter, levo para dentro da sua casa o mesmo cuidado e a mesma atenção que aprendi na formação.",
      "Cada animal tem seu jeito, seus horários e suas manias. Antes do primeiro atendimento, conversamos sobre a rotina do seu pet para que a sua ausência mude o mínimo possível o dia dele.",
    ],
    image: images.about,
  },

  /** Formação, experiência e registro profissional (exibidos no "Sobre" e no rodapé) */
  professional,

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
    /**
     * Aprovado pela Dra. Julia (seção 5), sem o item de orientação para procurar atendimento.
     * Texto sobre emergências aprovado por ela em 26/12/2026.
     */
    scope: {
      includesTitle: "O que o olhar veterinário acrescenta",
      includes: [
        "Observação atenta do bem-estar a cada visita ou passeio",
        "Aviso imediato ao tutor se algo parecer fora do normal",
      ],
      /** Conduta em caso de mal-estar durante o atendimento, exibida abaixo da lista */
      emergency:
        "Se o animal passar mal durante a visita ou o passeio, aviso o tutor na hora. Se for preciso, faço o atendimento veterinário, combinado à parte, ou levo o animal a uma clínica parceira ou à escolhida pelo tutor.",
      excludesTitle: "O que não faz parte do pet sitter",
      excludes: ["Consultas", "Diagnósticos", "Procedimentos clínicos"],
    },
  },

  services: {
    title: "Dois serviços, um mesmo cuidado.",
    intro:
      "Escolha o que faz sentido para a rotina do seu pet. Os detalhes de cada atendimento são combinados com você.",
    /** Fonte única: o hero, o formulário e as mensagens do WhatsApp leem esta lista. */
    items: services,
    /** Faixa "Como funciona o atendimento", abaixo dos cartões de serviço */
    info: serviceInfo,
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
      "Preencha os dados e sua mensagem chega organizada no WhatsApp da {firstName}. Se preferir, fale direto pelo botão.",
    steps: [
      { title: "Preencha os dados", text: "Leva cerca de um minuto." },
      { title: "Confira no WhatsApp", text: "A mensagem abre pronta; você revisa e envia." },
      { title: "Combine os detalhes", text: "Rotina, datas e cuidados são acertados com a {firstName}." },
    ],
  },

  form: {
    species: ["Cão", "Gato", "Outro"],
    /** Opção extra exibida depois dos serviços no campo "Serviço desejado" */
    serviceUndecided: "Ainda não sei",
  },

  /** Trava de publicação: ver confirmations, acima */
  confirmations,

  /** Textos de interface: botões, rótulos, mensagens e avisos */
  ui: {
    skipToContent: "Pular para o conteúdo",
    cta: {
      whatsapp: "Conversar no WhatsApp",
      whatsappShort: "WhatsApp",
      whatsappWithPhone: "Conversar no WhatsApp {phone}",
      contact: "Solicitar atendimento",
    },
    header: {
      homeLabel: "{name}, voltar ao início",
      navLabel: "Principal",
      mobileNavLabel: "Menu",
      openMenu: "Abrir menu",
      closeMenu: "Fechar menu",
    },
    hero: {
      highlightsLabel: "Destaques",
      servicesLabel: "Serviços oferecidos",
    },
    about: {
      instagramLink: "Acompanhe no Instagram @{handle}",
      educationLabel: "Formação",
      experienceLabel: "Experiência",
      registryLabel: "Registro profissional",
    },
    serviceInfo: {
      title: "Como funciona o atendimento",
      areaLabel: "Área de atendimento",
      hoursLabel: "Horários",
      pricingLabel: "Valores e condições",
    },
    services: {
      askShort: "Perguntar pelo WhatsApp",
      askLong: "Perguntar sobre {service}",
      whatsappMessage: "Olá, {firstName}! Vim pelo site e gostaria de saber mais sobre {service}.",
    },
    contact: {
      stepsLabel: "Como funciona",
      whatsappLabel: "WhatsApp",
      instagramLabel: "Instagram",
    },
    form: {
      requiredHint: "Todos os campos são obrigatórios, exceto a mensagem.",
      errorSummaryOne: "Falta corrigir 1 campo.",
      errorSummaryMany: "Falta corrigir {count} campos.",
      groups: { tutor: "Seus dados", pet: "Sobre o pet", booking: "Atendimento" },
      labels: {
        tutorName: "Seu nome",
        whatsapp: "Seu WhatsApp",
        petName: "Nome do animal",
        species: "Espécie",
        service: "Serviço desejado",
        period: "Data ou período",
        message: "Mensagem",
      },
      optional: "(opcional)",
      selectPlaceholder: "Selecione",
      placeholders: {
        whatsapp: "(62) 99999-9999",
        period: "Ex.: 20 a 27 de dezembro",
        message: "Rotina, idade, temperamento ou cuidados especiais do seu pet.",
      },
      errors: {
        tutorName: "Informe seu nome.",
        whatsapp: "Informe um WhatsApp com DDD, por exemplo (62) 99999-9999.",
        petName: "Informe o nome do animal.",
        species: "Escolha a espécie.",
        service: "Escolha o serviço desejado.",
        period: "Informe a data ou o período, por exemplo: 20 a 27 de dezembro.",
      },
      submit: "Enviar pelo WhatsApp",
      privacyNote: "O WhatsApp abre com a mensagem pronta. Nenhum dado fica salvo neste site.",
      success: {
        title: "Mensagem pronta no WhatsApp",
        text: "Abrimos o WhatsApp com os dados de {pet} já organizados. Confira e toque em enviar para a {firstName} receber.",
        reopen: "Abrir o WhatsApp novamente",
        reset: "Preencher outro pedido",
      },
      /** Mensagem enviada ao WhatsApp a partir do formulário */
      whatsappMessage: {
        intro: "Olá, {firstName}! Vim pelo site e gostaria de solicitar um atendimento.",
        tutorName: "Tutor(a)",
        whatsapp: "WhatsApp",
        petName: "Nome do pet",
        species: "Espécie",
        service: "Serviço",
        period: "Data ou período",
        message: "Mensagem",
      },
    },
    footer: {
      rights: "Todos os direitos reservados.",
    },
  },
} as const;

/** Variáveis disponíveis em todos os modelos de texto */
export const nameVars = { name: site.name, firstName: site.firstName } as const;

/** Opções do campo "Serviço desejado": os serviços cadastrados + "Ainda não sei" */
export const serviceOptions: readonly string[] = [
  ...site.services.items.map((s) => s.title),
  site.form.serviceUndecided,
];

export const whatsappLink = (text?: string) =>
  `https://wa.me/${site.contact.whatsappNumber}?text=${encodeURIComponent(
    text ?? fill(site.contact.whatsappGreeting, nameVars),
  )}`;

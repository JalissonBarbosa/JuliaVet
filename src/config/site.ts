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

export type ServiceId = "consulta" | "visitas" | "passeios";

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

/**
 * REVISÃO NA PRÉVIA (diretriz do gerente de 26/12/2026)
 * Cada chave marca, só na prévia, um texto que aguarda a Dra. Julia. Texto do marcador = valor; null = sem marcador.
 * Quando ela aprovar um texto, troque o valor por null. Na produção os marcadores nunca aparecem.
 */
export type PendingArea = "hero" | "consultation" | "includes" | "area" | "about" | "petSitter" | "emergency" | "why";

export type ServiceInfo = {
  /** Área de atendimento (bairros, cidades, deslocamento) */
  area: InfoBlock;
  /** Animais atendidos na consulta domiciliar */
  species: InfoBlock;
  /** Dias, horários, antecedência para agendar */
  hours: InfoBlock;
  /** Política de preços e condições (pagamento, cancelamento) */
  pricing: InfoBlock;
};

/**
 * Respostas complementares da Dra. Julia (26/12/2026):
 * - Formação: ela pediu para não colocar no site. Manter vazio e oculto.
 * - Experiência: confirmada como "há 3 anos" e citada no texto do "Sobre"; o item separado fica oculto.
 * - CRMV: exibição autorizada no questionário complementar (1.2 e 1.3, 26/12/2026), atendendo ao
 *   Manual de Publicidade do CFMV (nome completo e CRMV em local de destaque). Atua como autônoma (1.5).
 */
const professional: Professional = {
  crmv: "CRMV-GO nº 12103",
  showRegistry: true,
  education: [],
  showEducation: false,
  experience: null,
  showExperience: false,
};

/** Respostas do questionário da Dra. Julia (seções 6 a 8), aprovadas pelo gerente em 21/12/2026. */
const serviceInfo: ServiceInfo = {
  // 6.1 e 6.4. "Goiânia e região" a partir de 26/12/2026, com o novo foco em consulta domiciliar.
  // Questionário complementar 4.2: pet sitter só em Goiânia. PENDENTE: lista de municípios da consulta (4.1).
  area: { summary: "Consulta: Goiânia e região", details: ["Pet sitter: somente em Goiânia"] },
  // Questionário complementar 3.6
  species: { summary: "Cães e gatos", details: [] },
  // 7.6: a Dra. Julia pediu para não mostrar horários.
  hours: { summary: null, details: [], hidden: true },
  // 8.1, 8.4 e 8.6
  pricing: {
    summary: "Valores sob consulta pelo WhatsApp",
    // Formas de pagamento atualizadas pelo responsável do projeto em 26/12/2026 (maquininha com link de pagamento).
    // Sem desconto ou promoção, como pede o Manual de Publicidade do CFMV.
    details: ["Dinheiro, Pix ou cartão de crédito, à vista ou parcelado", "Também por link de pagamento"],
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
  /** Textos da consulta domiciliar aprovados (antes: escopo do olhar veterinário) */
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

const pendingApproval: Record<PendingArea, string | null> = {
  // Aprovados no questionário complementar (26/12/2026)
  hero: null,
  consultation: null,
  includes: null,
  about: null,
  petSitter: null,
  emergency: null,
  why: null,
  // Aviso retirado a pedido do responsável do projeto (27/12/2026); a área segue "Consulta: Goiânia e região"
  area: null,
};

/**
 * Publicação liberada pelo responsável do projeto em 27/12/2026.
 * - textoSobre, itensDosServicos, escopoVeterinario, contatos: aprovados pela Dra. Julia no questionário complementar.
 * - informacoesComerciais: revisadas no questionário complementar; lista de municípios segue em aberto.
 * - autorizacaoDasFotos: tutores autorizaram o uso das fotos pelo WhatsApp (informado pelo responsável em 27/12/2026).
 * - fotosDefinitivas: fotos atuais aceitas como definitivas pelo responsável do projeto.
 */
const confirmations: Confirmations = {
  textoSobre: true,
  itensDosServicos: true,
  escopoVeterinario: true,
  informacoesComerciais: true,
  contatos: true,
  autorizacaoDasFotos: true,
  fotosDefinitivas: true,
};

/** Domínio provisório: a trava impede publicar em produção com ele */
export const PROVISIONAL_URL = "https://julialopes-petsitter.vercel.app";

/**
 * SERVIÇO PRINCIPAL: CONSULTA DOMICILIAR (26/12/2026)
 * O foco do site passou a ser a consulta veterinária em casa; o pet sitter é secundário.
 * Textos e itens aprovados pela Dra. Julia no questionário complementar (seções 2 e 3, 26/12/2026).
 * Ultrassom e raio X são feitos em casa (3.4).
 */
const consultation = {
  id: "consulta" as ServiceId,
  icon: "stethoscope",
  title: "Consulta domiciliar",
  summary: "Atendimento veterinário na sua casa, para o seu pet ser examinado no ambiente que ele conhece.",
  includes: [
    "Consulta clínica e exame físico",
    "Vacinação",
    "Coleta de exames para laboratório",
    "Exames de imagem: ultrassom e raio X",
    "Aplicação de medicação e curativos",
  ],
} as const;

const services = [
  {
    id: "visitas" as ServiceId,
    icon: "house",
    /** Antes "Visitas domiciliares"; renomeado para não confundir com a consulta domiciliar (26/12/2026). */
    title: "Visitas de pet sitter",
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
   * Endereço oficial desde 27/12/2026: domínio de produção do projeto na Vercel.
   * Domínio próprio fora de uso por enquanto (decisão de 27/12/2026). Se um dia for registrado
   * (ex.: drajulialopes.vet.br) e ligado à Vercel, trocar este valor.
   */
  url: "https://juliavet.vercel.app" as string,
  /** Grafia confirmada pela Dra. Julia em 26/12/2026: sem acento, com "Dra." (preferência reafirmada em 1.8) */
  name: "Dra. Julia Lopes",
  /** Nome completo como consta no CRMV (questionário complementar 1.1): exibido junto do CRMV */
  fullName: "Anna Julia de Lima Lopes",
  /** Nome sem o tratamento, usado nos dados para o Google */
  personName: "Julia Lopes",
  honorific: "Dra.",
  /** Como o nome aparece nas mensagens ("Olá, Dra. Julia!") */
  firstName: "Dra. Julia",
  profession: "Médica veterinária",
  role: "Médica veterinária a domicílio",
  locale: "pt_BR",

  seo: {
    title: "Dra. Julia Lopes | Médica veterinária a domicílio em Goiânia",
    /** Nome usado nos dados estruturados do Google */
    businessName: "Dra. Julia Lopes | Veterinária a domicílio",
    description:
      "Consulta veterinária em casa em Goiânia e região: consulta clínica, vacinação, coleta de exames e medicação com a Dra. Julia Lopes. Também faz pet sitter, com visitas e passeios.",
    keywords: [
      "veterinária a domicílio",
      "consulta veterinária em casa",
      "veterinário domiciliar Goiânia",
      "vacinação em casa",
      "pet sitter",
    ],
  },

  contact: {
    /** Apenas dígitos, com código do país (55) e DDD */
    whatsappNumber: "5562983462008",
    whatsappDisplay: "(62) 98346-2008",
    whatsappGreeting: "Olá, {firstName}! Vim pelo site e gostaria de saber mais sobre os atendimentos.",
    /** @vet.julialopes: perfil informado pela Dra. Julia no questionário (9.2), adotado pelo gerente em 21/12/2026 */
    instagramHandle: "vet.julialopes",
    instagramUrl: "https://www.instagram.com/vet.julialopes/",
  },

  nav: [
    { label: "Consulta", href: "#consulta" },
    { label: "Sobre", href: "#sobre" },
    { label: "Pet sitter", href: "#pet-sitter" },
    { label: "Galeria", href: "#galeria" },
    { label: "Contato", href: "#contato" },
  ],

  hero: {
    title: "Consulta veterinária no conforto da sua casa.",
    description:
      "Sou médica veterinária e atendo seu pet onde ele se sente seguro: consulta clínica, vacinação, coleta de exames e medicação, em Goiânia e região. Quando você precisa viajar, também cuido dele como pet sitter.",
    /** Destaques curtos exibidos abaixo dos botões (fatos do posicionamento, sem promessas) */
    highlights: ["Médica veterinária", "Atendimento em casa", "Goiânia e região"],
    image: images.hero,
  },

  about: {
    title: "Prazer, eu sou a Dra. Julia.",
    /**
     * Base: texto aprovado pela Dra. Julia (questionário, seção 2, e "há 3 anos" em 26/12/2026).
     * Segunda frase ajustada ao novo foco em consulta domiciliar. PENDENTE: aprovação dela.
     * Atualizar o número de anos quando mudar.
     */
    paragraphs: [
      "Sou médica veterinária há 3 anos, com experiência em atendimento e cuidados emergenciais. Levo para dentro da sua casa a consulta veterinária e, quando você precisa se ausentar, o cuidado de pet sitter, sempre com a atenção que aprendi na formação.",
      "Cada animal tem seu jeito, seus horários e suas manias. Antes do primeiro atendimento, conversamos sobre a rotina do seu pet para que a sua ausência mude o mínimo possível o dia dele.",
    ],
    image: images.about,
  },

  /** Formação, experiência e registro profissional (exibidos no "Sobre" e no rodapé) */
  professional,

  /** Seção principal: consulta domiciliar (substitui a antiga seção "O olhar veterinário") */
  consultation: {
    ...consultation,
    sectionTitle: "O consultório vai até o seu pet.",
    intro:
      "Na consulta domiciliar, o exame acontece no ambiente que o animal conhece. Sem caixa de transporte, trânsito ou sala de espera, a avaliação fica mais tranquila para ele e para você.",
    points: [
      {
        icon: "house",
        title: "Menos estresse",
        text: "Seu pet é atendido em casa, sem o desgaste do transporte e do ambiente desconhecido.",
      },
      {
        icon: "eye",
        title: "Atenção ao contexto",
        text: "Ver a rotina e o espaço do animal ajuda a entender hábitos, alimentação e comportamento.",
      },
      {
        icon: "message-circle",
        title: "Tempo para conversar",
        text: "Atendimento individual, com espaço para tirar dúvidas e combinar os próximos cuidados.",
      },
    ],
    includesTitle: "O que a consulta domiciliar inclui",
    infoTitle: "Como agendar",
  },

  services: {
    title: "Também sou pet sitter.",
    intro:
      "Quando você precisa se ausentar, cuido do seu pet em casa ou levo para passear, com o olhar de quem é médica veterinária. Os detalhes são combinados com você.",
    /** Serviços de pet sitter. O hero, o formulário e o WhatsApp leem a consulta + esta lista (allServices). */
    items: services,
    /** Conduta em caso de mal-estar durante o pet sitter. Aprovado pela Dra. Julia em 26/12/2026. */
    emergency:
      "Se o animal passar mal durante a visita ou o passeio, aviso o tutor na hora. Se for preciso, faço o atendimento veterinário, combinado à parte, ou levo o animal a uma clínica parceira ou à escolhida pelo tutor.",
    /** Área, horários e valores: exibidos no bloco "Como agendar" da consulta e valem para todos os serviços */
    info: serviceInfo,
  },

  why: {
    title: "Por que escolher a Dra. Julia?",
    items: [
      {
        icon: "stethoscope",
        title: "Médica veterinária",
        text: "Consulta, vacinação e cuidados feitos por quem tem formação em Medicina Veterinária.",
      },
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
    /** "Outro" mantido para o pet sitter; a consulta atende só cães e gatos (questionário complementar 3.6) */
    species: ["Cão", "Gato", "Outro"],
    /** Opção extra exibida depois dos serviços no campo "Serviço desejado" */
    serviceUndecided: "Ainda não sei",
  },

  /** Trava de publicação: ver confirmations, acima */
  confirmations,

  /** Marcadores de revisão da prévia: ver pendingApproval, acima */
  review: {
    pendingApproval,
    /**
     * CRMV: a decisão de ocultar está em reavaliação (gerente, 26/12/2026). O Manual de Publicidade do CFMV,
     * divulgado pelo CRMV-GO em nov/2026, pede nome completo e número do CRMV em local de destaque do site.
     * true = a prévia mostra um marcador no lugar do CRMV.
     * false desde 26/12/2026: ela autorizou exibir nome completo e CRMV (questionário complementar 1.3).
     */
    registryPending: false,
    registryPendingLabel: "CRMV: exibição em análise (Manual de Publicidade)",
  },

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
      title: "Como agendar",
      areaLabel: "Área de atendimento",
      speciesLabel: "Animais atendidos",
      hoursLabel: "Horários",
      pricingLabel: "Valores e condições",
    },
    consultation: {
      cta: "Agendar consulta pelo WhatsApp",
      ctaShort: "Agendar consulta",
      whatsappMessage: "Olá, {firstName}! Vim pelo site e gostaria de agendar uma consulta domiciliar.",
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

/** Todos os serviços, na ordem de destaque: a consulta domiciliar primeiro, depois o pet sitter */
export const allServices = [site.consultation, ...site.services.items] as const;

/** Opções do campo "Serviço desejado": todos os serviços + "Ainda não sei" */
export const serviceOptions: readonly string[] = [...allServices.map((s) => s.title), site.form.serviceUndecided];

export const whatsappLink = (text?: string) =>
  `https://wa.me/${site.contact.whatsappNumber}?text=${encodeURIComponent(
    text ?? fill(site.contact.whatsappGreeting, nameVars),
  )}`;

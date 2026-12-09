import heroCoverDesktopImg from './assets/images/hero_cover_desktop_1796673682403.jpg';
import heroCoverMobileImg from './assets/images/hero_cover_mobile_clean_1796673695975.jpg';
import portraitMarinaImg from './assets/images/portrait_marina_duarte_1796668998562.jpg';
import areaClinicaImg from './assets/images/area_nutricao_clinica_1796674476866.jpg';
import areaEsportivaImg from './assets/images/area_nutricao_esportiva_1796674476977.jpg';
import areaOrganizacaoImg from './assets/images/hero_nutrition_editorial_1796668997777.jpg';
import diferenciaisImg from './assets/images/sports_nutrition_flatlay_1796668999341.jpg';
import modalidadePresencialImg from './assets/images/consultation_space_detail_1796668998855.jpg';
import modalidadeOnlineImg from './assets/images/modalidade_online_editorial_1796674477885.jpg';
import localizacaoAmbienteImg from './assets/images/localizacao_ambiente_ilustrativo_1796674478036.jpg';
import retratoYajairaImg from './assets/images/retrato-yajaira-correa-site.jpg';

export type SectionKey =
  | 'presentation'
  | 'areas'
  | 'steps'
  | 'differentials'
  | 'modalities'
  | 'plans'
  | 'testimonials'
  | 'preContact'
  | 'faq'
  | 'location'
  | 'finalCta';

export interface NavItemConfig {
  label: string;
  href: string;
  sectionKey?: SectionKey;
}

export interface HeroVideoSource {
  mp4Url?: string;
  webmUrl?: string;
  aspectRatio: '16:9' | '9:16';
}

export interface SiteConfig {
  professional: {
    name: string;
    shortName: string;
    title: string;
    registration?: string;
    cityTag: string;
    bio: {
      eyebrow: string;
      heading: string;
      lead: string;
      paragraphs: string[];
      pillars: Array<{
        label: string;
        description: string;
      }>;
    };
    portrait: {
      src: string;
      alt: string;
      objectPosition: string;
      caption: string;
    };
  };
  brand: {
    logo: {
      wordmark: string;
      monogram: string;
      descriptor: string;
    };
  };
  nav: NavItemConfig[];
  hero: {
    identification: string;
    headline: string;
    subheadline: string;
    ctaPrimaryLabel: string;
    ctaSecondaryLabel: string;
    trustItems: string[];
    covers: {
      desktopSrc: string;
      mobileSrc: string;
      objectPosition: string;
    };
    videos?: {
      enabled: boolean;
      desktop?: HeroVideoSource;
      mobile?: HeroVideoSource;
    };
  };
  areas: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{
      id: string;
      title: string;
      description: string;
      bullets: string[];
      image: string;
      imageAlt: string;
    }>;
  };
  steps: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{
      title: string;
      description: string;
    }>;
  };
  differentials: {
    eyebrow: string;
    title: string;
    subtitle: string;
    image: string;
    imageAlt: string;
    items: Array<{
      title: string;
      description: string;
    }>;
  };
  modalities: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{
      id: 'presencial' | 'online';
      enabled: boolean;
      title: string;
      description: string;
      image: string;
      imageAlt: string;
    }>;
  };
  plans: {
    eyebrow: string;
    title: string;
    subtitle: string;
    priceNote: string;
    items: Array<{
      id: string;
      name: string;
      price: string;
      priceNote?: string;
      monthlyEquivalent?: string;
      badge?: string;
      features: string[];
    }>;
  };
  testimonials: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{
      quote: string;
      name: string;
      tag: string;
    }>;
  };
  preContact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    stepTitles: string[];
    stepLabels: string[];
    objectives: string[];
    modalityOptions: string[];
    periodOptions: string[];
    formLabels: {
      name: string;
      whatsapp: string;
      notes: string;
    };
    planPrefix: string;
    objectivePrefix: string;
    backLabel: string;
    submitLabel: string;
    note: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{
      question: string;
      answer: string;
    }>;
  };
  location: {
    eyebrow: string;
    title: string;
    subtitle: string;
    image: string;
    imageAlt: string;
    addressConfirmed: boolean;
    demoNotice: string;
    mapUrl?: string;
    info: Array<{
      label: string;
      value: string;
    }>;
  };
  finalCta: {
    heading: string;
    subheading: string;
    ctaLabel: string;
  };
  footer: {
    contactSummary: string;
    legal: string;
  };
  contact: {
    whatsapp: {
      number: string;
      display: string;
      defaultMessage: string;
    };
    instagram: {
      handle: string;
      url: string;
    };
    email: {
      address: string;
      mailto: string;
    };
    hours: string;
  };
  settings: {
    demoMode: boolean;
    demoNotice: string;
    demoActionNotice: string;
    sections: Record<SectionKey, boolean>;
  };
}

export const siteConfig: SiteConfig = {
  professional: {
    name: 'Yajaira Correa',
    shortName: 'Yajaira Correa',
    title: 'Nutricionista da SOP e SOMP',
    registration: 'CRN2 16855',
    cityTag: 'Atendimento Online',
    bio: {
      eyebrow: 'Nutricionista da SOP e SOMP',
      heading: 'Cuidado nutricional para mulheres com SOP que querem viver com mais leveza',
      lead:
        'Yajaira Correa é nutricionista e ajuda mulheres com SOP a emagrecer e a controlar o açúcar no sangue com um plano alimentar que cabe na rotina real.',
      paragraphs: [
        'A SOP muda a fome, o sono, o humor e o peso. Por isso o acompanhamento começa com escuta e com um plano feito para a sua história, e não com uma dieta pronta igual para todo mundo.',
        'O trabalho é online e contínuo. Você tem consultas por videochamada, ajustes no plano conforme a sua evolução e apoio pelo WhatsApp entre as consultas.',
      ],
      pillars: [
        {
          label: 'Escuta',
          description: 'Cada mulher com SOP vive sintomas diferentes e o plano começa por entender a sua rotina.',
        },
        {
          label: 'Plano real',
          description: 'Um plano alimentar que cabe na sua vida e que você consegue manter sem radicalismo.',
        },
        {
          label: 'Acompanhamento',
          description: 'Ajustes ao longo do caminho com retorno e acompanhamento contínuo.',
        },
      ],
    },
    portrait: {
      src: retratoYajairaImg,
      alt: 'Retrato da nutricionista Yajaira Correa',
      objectPosition: '50% 50%',
      caption: 'Yajaira Correa • Nutricionista da SOP e SOMP • CRN2 16855',
    },
  },
  brand: {
    logo: {
      wordmark: 'Yajaira Correa',
      monogram: 'YC',
      descriptor: 'Nutrição para SOP e SOMP',
    },
  },
  nav: [
    { label: 'Quem é Yajaira', href: '#apresentacao', sectionKey: 'presentation' },
    { label: 'Atendimento', href: '#areas', sectionKey: 'areas' },
    { label: 'Como funciona', href: '#como-funciona', sectionKey: 'steps' },
    { label: 'Planos', href: '#planos', sectionKey: 'plans' },
    { label: 'Dúvidas', href: '#duvidas', sectionKey: 'faq' },
    { label: 'Contato', href: '#contato' },
  ],
  hero: {
    identification: 'Yajaira Correa • Nutricionista da SOP e SOMP',
    headline: 'Emagrecer com SOP sem passar fome e sem dieta maluca',
    subheadline:
      'Acompanhamento nutricional online para mulheres com SOP que querem emagrecer, controlar o açúcar no sangue e viver com mais energia e leveza.',
    ctaPrimaryLabel: 'Quero conversar no WhatsApp',
    ctaSecondaryLabel: 'Ver o acompanhamento',
    trustItems: ['Atendimento 100% online', 'Plano feito para a sua rotina', 'CRN2 16855'],
    covers: {
      desktopSrc: retratoYajairaImg,
      mobileSrc: retratoYajairaImg,
      objectPosition: '50% 35%',
    },
    videos: {
      enabled: true,
      desktop: {
        mp4Url: './assets/aistudio/hero_video_16x9_1796673701945.mp4',
        aspectRatio: '16:9',
      },
      mobile: {
        mp4Url: './assets/aistudio/hero_video_vertical_1796673702111.mp4',
        aspectRatio: '9:16',
      },
    },
  },
  areas: {
    eyebrow: 'Atendimento',
    title: 'Atenção especializada para quem vive com SOP',
    subtitle: 'Um plano alimentar feito para a sua rotina e para os seus sintomas, com acompanhamento próximo do começo ao fim.',
    items: [
      {
        id: 'sop-somp',
        title: 'SOP e SOMP',
        description:
          'Cuidado nutricional para aliviar os sintomas da SOP e apoiar o equilíbrio hormonal com comida de verdade e rotina possível.',
        bullets: [
          'Atenção aos sinais da SOP no dia a dia',
          'Estratégias para controlar a fome e a vontade de doce',
          'Plano alimentar que respeita a sua rotina',
        ],
        image: areaClinicaImg,
        imageAlt: 'Mesa com chá e caderno de anotações em ambiente claro e acolhedor',
      },
      {
        id: 'emagrecimento-sop',
        title: 'Emagrecimento com SOP',
        description:
          'Emagrecimento com método e sem radicalismo para mulheres com SOP que já tentaram de tudo e não querem mais recomeçar do zero.',
        bullets: [
          'Meta realista para o seu corpo e a sua rotina',
          'Ajustes semanais conforme a sua evolução',
          'Apoio para manter o resultado no longo prazo',
        ],
        image: areaEsportivaImg,
        imageAlt: 'Tigela de iogurte com frutas e sementes sobre uma mesa de madeira',
      },
      {
        id: 'organizacao-alimentar',
        title: 'Organização alimentar',
        description:
          'Uma rotina alimentar simples e organizada para você comer bem sem passar horas na cozinha e sem depender de delivery todos os dias.',
        bullets: [
          'Cardápio prático para a semana inteira',
          'Lista de compras e preparo simplificado',
          'Refeições rápidas para dias corridos',
        ],
        image: areaOrganizacaoImg,
        imageAlt: 'Ingredientes frescos organizados sobre uma mesa de madeira',
      },
    ],
  },
  steps: {
    eyebrow: 'Como funciona',
    title: 'Comece o acompanhamento em 3 passos simples',
    subtitle: 'Você não precisa se preparar. Basta falar com Yajaira Correa no WhatsApp.',
    items: [
      {
        title: 'Conversa inicial',
        description: 'Agendamento de uma conversa inicial para conhecer sua história, sua rotina e seus objetivos.',
      },
      {
        title: 'Plano personalizado',
        description: 'Montagem de um plano alimentar feito para a sua rotina e para os seus sintomas da SOP.',
      },
      {
        title: 'Acompanhamento',
        description: 'Consultas de retorno para ajustar o plano conforme a sua evolução e manter o resultado.',
      },
    ],
  },
  differentials: {
    eyebrow: 'Diferenciais',
    title: 'Por que acompanhar com Yajaira Correa',
    subtitle: 'Um acompanhamento próximo, com método e sem promessas milagrosas.',
    image: diferenciaisImg,
    imageAlt: 'Mesa com alimentos frescos e caderno de planejamento alimentar',
    items: [
      {
        title: 'Escuta de verdade',
        description: 'Antes de qualquer plano, Yajaira Correa escuta a sua história, os seus sintomas e a sua rotina.',
      },
      {
        title: 'Plano sem radicalismo',
        description: 'Nada de dieta maluca ou proibição total. O plano é feito para a sua vida real e cabe no seu dia a dia.',
      },
      {
        title: 'Acompanhamento contínuo',
        description: 'Você não fica sozinha depois da primeira consulta. Os ajustes acontecem ao longo do acompanhamento.',
      },
      {
        title: 'Foco em SOP e SOMP',
        description: 'Um olhar especializado para mulheres com SOP que querem emagrecer e viver com mais energia.',
      },
    ],
  },
  modalities: {
    eyebrow: 'Modalidades',
    title: 'Atendimento online, onde você estiver',
    subtitle: 'A consulta online tem a mesma atenção de um atendimento presencial e o acompanhamento continua entre as consultas.',
    items: [
      {
        id: 'presencial',
        enabled: false,
        title: 'Atendimento presencial',
        description: 'Consulta presencial com foco no cuidado nutricional e na rotina alimentar.',
        image: modalidadePresencialImg,
        imageAlt: 'Detalhe de um espaço de consulta claro e acolhedor',
      },
      {
        id: 'online',
        enabled: true,
        title: 'Atendimento Online',
        description: 'Consulta por videochamada, com a mesma atenção de um atendimento presencial e acompanhamento entre as consultas.',
        image: modalidadeOnlineImg,
        imageAlt: 'Mesa com notebook e alimentos frescos em um ambiente de consulta online',
      },
    ],
  },
  plans: {
    eyebrow: 'Planos',
    title: 'Escolha o acompanhamento ideal para você',
    subtitle: 'Os valores abaixo são ilustrativos e serão confirmados com Yajaira Correa no primeiro contato.',
    priceNote: 'Valores ilustrativos e sujeitos a confirmação no primeiro contato.',
    items: [
      {
        id: 'acompanhamento-inicial',
        name: 'Acompanhamento Inicial',
        price: 'R$ 290',
        priceNote: 'por consulta',
        features: [
          'Primeira consulta online completa',
          'Plano alimentar personalizado para SOP',
          'Retorno em até 30 dias',
        ],
      },
      {
        id: 'acompanhamento-continuo',
        name: 'Acompanhamento Contínuo',
        price: 'R$ 690',
        priceNote: 'por trimestre',
        monthlyEquivalent: 'R$ 173 por mês',
        badge: 'Mais escolhido',
        features: [
          'Consultas online mensais',
          'Ajustes do plano conforme a evolução',
          'Suporte pelo WhatsApp entre consultas',
        ],
      },
      {
        id: 'acompanhamento-completo',
        name: 'Acompanhamento Completo',
        price: 'R$ 1.190',
        priceNote: 'por trimestre',
        monthlyEquivalent: 'R$ 298 por mês',
        features: [
          'Consultas online quinzenais',
          'Plano alimentar e rotina organizados',
          'Acompanhamento próximo por 3 meses',
        ],
      },
    ],
  },
  testimonials: {
    eyebrow: 'Depoimentos',
    title: 'Quem já acompanhou com Yajaira Correa',
    subtitle: 'Relatos de pacientes acompanhadas com Yajaira Correa.',
    items: [],
  },
  preContact: {
    eyebrow: 'Agendamento',
    title: 'Em que Yajaira Correa pode ajudar?',
    subtitle: 'Responda 3 perguntas rápidas e fale com Yajaira Correa no WhatsApp com tudo pronto.',
    stepTitles: [
      'Qual é o principal objetivo do contato?',
      'Qual modalidade você prefere?',
      'Qual é o melhor período para você?',
    ],
    stepLabels: ['Objetivo', 'Modalidade', 'Período'],
    objectives: [
      'Emagrecer com SOP',
      'Controlar o açúcar no sangue',
      'Organizar minha alimentação',
      'Outro objetivo',
    ],
    modalityOptions: ['Atendimento online', 'Ainda estou avaliando'],
    periodOptions: ['Ainda hoje', 'Esta semana', 'Próxima semana', 'Ainda não sei'],
    formLabels: {
      name: 'Seu nome (opcional)',
      whatsapp: 'Seu WhatsApp (opcional)',
      notes: 'Observações (opcional)',
    },
    planPrefix: 'Modalidade consultada',
    objectivePrefix: 'Objetivo',
    backLabel: 'Voltar',
    submitLabel: 'Falar com Yajaira Correa no WhatsApp',
    note: 'Ao enviar, o WhatsApp abrirá com a sua mensagem. Para obter valores e horários atualizados, confirme com Yajaira Correa na conversa.',
  },
  faq: {
    eyebrow: 'Dúvidas',
    title: 'Perguntas frequentes',
    subtitle: 'Veja as respostas para as dúvidas mais comuns sobre o acompanhamento.',
    items: [
      {
        question: 'Como funciona a primeira consulta?',
        answer:
          'A primeira consulta é online e começa com uma conversa sobre a sua história, os seus sintomas e a sua rotina. Depois, Yajaira Correa monta um plano alimentar feito para você e define os próximos passos do acompanhamento.',
      },
      {
        question: 'O acompanhamento ajuda quem tem SOP e quer emagrecer?',
        answer:
          'Sim. O acompanhamento é pensado para mulheres com SOP que querem emagrecer sem radicalismo, com um plano que respeita o seu corpo, a sua rotina e os seus sintomas.',
      },
      {
        question: 'Como acontece o atendimento online?',
        answer:
          'As consultas acontecem por videochamada e o acompanhamento continua pelo WhatsApp entre as consultas. Você recebe o plano alimentar e os materiais de apoio para seguir no seu ritmo.',
      },
      {
        question: 'Como solicito o agendamento de um horário?',
        answer:
          'Use o botão de WhatsApp desta página para falar com Yajaira Correa. Para obter valores e horários atualizados, envie uma mensagem com o seu objetivo e o melhor período para você.',
      },
    ],
  },
  location: {
    eyebrow: 'Localização',
    title: 'Onde acontece o atendimento',
    subtitle: 'Confira as informações do atendimento online com Yajaira Correa.',
    image: localizacaoAmbienteImg,
    imageAlt: 'Espaço de consulta iluminado e acolhedor',
    addressConfirmed: false,
    demoNotice: 'Local e endereço a confirmar com Yajaira Correa no primeiro contato.',
    mapUrl: 'https://www.openstreetmap.org/export/embed.html?bbox=-46.69%2C-23.58%2C-46.62%2C-23.54&layer=mapnik&marker=-23.56%2C-46.655',
    info: [
      { label: 'Endereço', value: 'A confirmar no primeiro contato' },
      { label: 'Atendimento', value: 'Online, por videochamada' },
      { label: 'Região', value: 'Atendimento para todo o Brasil' },
    ],
  },
  finalCta: {
    heading: 'Pronta para viver com mais leveza com SOP?',
    subheading: 'Fale com Yajaira Correa no WhatsApp e comece o acompanhamento nutricional feito para você.',
    ctaLabel: 'Quero conversar no WhatsApp',
  },
  footer: {
    contactSummary:
      'Atendimento online para mulheres com SOP e SOMP. Para obter valores, horários e outras informações atualizadas, fale com Yajaira Correa pelo WhatsApp.',
    legal:
      'Atendimento online. Valores ilustrativos e sujeitos a confirmação no primeiro contato. Conteúdo publicado em 09/12/2026.',
  },
  contact: {
    whatsapp: {
      number: '5554991805051',
      display: '(54) 99180-5051',
      defaultMessage: 'Olá Yajaira, gostaria de conversar sobre o acompanhamento nutricional para SOP.',
    },
    instagram: {
      handle: '@nutricionistadasop',
      url: 'https://www.instagram.com/nutricionistadasop/',
    },
    email: {
      address: '',
      mailto: '',
    },
    hours: 'Horários a combinar pelo WhatsApp',
  },
  settings: {
    demoMode: false,
    demoNotice: 'Prévia do site de Yajaira Correa, nutricionista da SOP e SOMP.',
    demoActionNotice: 'Para agendar, fale com Yajaira Correa pelo WhatsApp.',
    sections: {
      presentation: true,
      areas: true,
      steps: true,
      differentials: true,
      modalities: true,
      plans: true,
      testimonials: false,
      preContact: true,
      faq: true,
      location: false,
      finalCta: true,
    },
  },
};

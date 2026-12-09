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
  sectionKey: SectionKey;
}

export interface HeroVideoSource {
  mp4Url: string;
  webmUrl: string;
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
    colors: {
      primary: string;
      primaryDark: string;
      primarySoft: string;
      secondary: string;
      background: string;
      surface: string;
      muted: string;
    };
    fonts: {
      display: string;
      sans: string;
    };
  };
  hero: {
    identification: string;
    headline: string;
    subheadline: string;
    primaryCta: {
      label: string;
      href: string;
    };
    secondaryCta: {
      label: string;
      href: string;
    };
    videos: {
      enabled: boolean;
      concept: string;
      desktop: HeroVideoSource;
      mobile: HeroVideoSource;
    };
    covers: {
      desktopSrc: string;
      desktopAlt: string;
      mobileSrc: string;
      mobileAlt: string;
    };
    framing: {
      desktopObjectPosition: string;
      mobileObjectPosition: string;
    };
  };
  content: {
    areas: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: Array<{
        id: string;
        number: string;
        title: string;
        shortDescription: string;
        details: string;
        focusPoints: string[];
        image: {
          src: string;
          alt: string;
          objectPosition: string;
        };
      }>;
    };
    steps: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: Array<{
        step: string;
        title: string;
        description: string;
      }>;
    };
    differentials: {
      eyebrow: string;
      title: string;
      subtitle: string;
      image: {
        src: string;
        alt: string;
        objectPosition: string;
      };
      items: Array<{
        number: string;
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
        label: string;
        title: string;
        description: string;
        ctaLabel: string;
        image: {
          src: string;
          alt: string;
          objectPosition: string;
        };
      }>;
    };
    plans: {
      eyebrow: string;
      title: string;
      subtitle: string;
      illustrativeNote: string;
      featureCatalog: Array<{
        id: string;
        label: string;
      }>;
      items: Array<{
        id: string;
        name: string;
        purpose: string;
        price: string;
        priceNote: string;
        description: string;
        highlight?: boolean;
        includedFeatureIds: string[];
        ctaLabel: string;
      }>;
    };
    testimonials: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: Array<{
        id: string;
        author: string;
        context: string;
        quote: string;
      }>;
    };
    preContact: {
      eyebrow: string;
      title: string;
      subtitle: string;
      stepTitles: [string, string, string];
      objectives: string[];
      modalityOptions: string[];
      periodOptions: string[];
      demoNotice: string;
      labels: {
        back: string;
        next: string;
        finish: string;
        edit: string;
        copy: string;
        copied: string;
        whatsapp: string;
        nameLabel: string;
        namePlaceholder: string;
        notesLabel: string;
        notesPlaceholder: string;
        planPrefix: string;
      };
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
    finalCta: {
      eyebrow: string;
      title: string;
      subtitle: string;
      ctaLabel: string;
      href: string;
    };
  };
  contact: {
    whatsapp: {
      number: string;
      display: string;
      defaultMessage: string;
      baseUrl: string;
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
  location: {
    eyebrow: string;
    title: string;
    subtitle: string;
    addressConfirmed: boolean;
    demoTitle: string;
    demoSubtitle: string;
    demoMapLabel: string;
    clinicName: string;
    address: {
      street: string;
      complement: string;
      cityState: string;
      zipCode: string;
    };
    reference: string;
    image: {
      src: string;
      alt: string;
      caption: string;
    };
    map: {
      center: { lat: number; lng: number } | null;
      zoom: number;
      demoCenter: { lat: number; lng: number };
      demoZoom: number;
      mapId: string;
    };
    routeLinks: Array<{
      id: string;
      label: string;
      url: string;
    }>;
  };
  settings: {
    demoMode: boolean;
    demoNotice: string;
    demoActionNotices: {
      whatsapp: string;
      instagram: string;
      maps: string;
    };
    headerCtaLabel: string;
    navigation: NavItemConfig[];
    sections: Record<SectionKey, boolean>;
  };
}

export function buildWhatsAppUrl(rawNumber: string, message?: string): string {
  const digits = rawNumber.replace(/\D/g, '');
  const text = message?.trim()
    ? `?text=${encodeURIComponent(message.trim())}`
    : '';
  return `https://wa.me/${digits}${text}`;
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
    colors: {
      primary: '#c28a37',
      primaryDark: '#a6752a',
      primarySoft: '#f0e3c8',
      secondary: '#1c2733',
      background: '#faf7f1',
      surface: '#ffffff',
      muted: '#f3ede1',
    },
    fonts: {
      display: "'Cormorant Garamond', Georgia, serif",
      sans: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
    },
  },
  hero: {
    identification: 'Yajaira Correa • Nutricionista da SOP e SOMP',
    headline: 'Emagrecer com SOP sem passar fome e sem dieta maluca',
    subheadline:
      'Acompanhamento nutricional online para mulheres com SOP que querem emagrecer, controlar o açúcar no sangue e viver com mais energia e leveza.',
    primaryCta: {
      label: 'Quero conversar no WhatsApp',
      href: '#pre-contato',
    },
    secondaryCta: {
      label: 'Ver o acompanhamento',
      href: '#etapas',
    },
    videos: {
      enabled: true,
      concept: 'Vídeo de atendimento nutricional online e planejamento alimentar para mulheres com SOP.',
      desktop: {
        mp4Url: './assets/aistudio/V_deo_Tecnologia_Desktop_16_9_-_30s_5884b30e.mp4',
        webmUrl: '',
        aspectRatio: '16:9',
      },
      mobile: {
        mp4Url: './assets/aistudio/V_deo_Tecnologia_Mobile_9_16_-_30s_be8c06fd.mp4',
        webmUrl: '',
        aspectRatio: '9:16',
      },
    },
    covers: {
      desktopSrc: retratoYajairaImg,
      desktopAlt: 'Retrato da nutricionista Yajaira Correa em ambiente acolhedor.',
      mobileSrc: retratoYajairaImg,
      mobileAlt: 'Retrato vertical da nutricionista Yajaira Correa.',
    },
    framing: {
      desktopObjectPosition: '50% 35%',
      mobileObjectPosition: '50% 35%',
    },
  },
  content: {
    areas: {
      eyebrow: 'Áreas de atuação',
      title: 'Atenção especializada para quem vive com SOP',
      subtitle:
        'Um plano alimentar feito para a sua rotina e para os seus sintomas, com acompanhamento próximo do começo ao fim.',
      items: [
        {
          id: 'sop-somp',
          number: '01',
          title: 'SOP e SOMP',
          shortDescription:
            'Cuidado nutricional para aliviar os sintomas da SOP e apoiar o equilíbrio hormonal.',
          details:
            'Acompanhamento nutricional para mulheres com SOP e SOMP, com atenção aos sinais do dia a dia, à fome, à vontade de doce e à rotina real, sempre com comida de verdade e sem radicalismo.',
          focusPoints: [
            'Atenção aos sinais da SOP no dia a dia',
            'Estratégias para controlar a fome e a vontade de doce',
            'Plano alimentar que respeita a sua rotina',
          ],
          image: {
            src: areaClinicaImg,
            alt: 'Caderno de anotações, xícara de chá e ramos de oliveira sobre mesa clara sob luz da manhã.',
            objectPosition: '50% 50%',
          },
        },
        {
          id: 'emagrecimento-sop',
          number: '02',
          title: 'Emagrecimento com SOP',
          shortDescription: 'Emagrecimento com método e sem radicalismo para mulheres com SOP.',
          details:
            'Emagrecimento com meta realista para o seu corpo e a sua rotina, com ajustes semanais conforme a sua evolução e apoio para manter o resultado no longo prazo, sem recomeçar do zero a cada tentativa.',
          focusPoints: [
            'Meta realista para o seu corpo e a sua rotina',
            'Ajustes semanais conforme a sua evolução',
            'Apoio para manter o resultado no longo prazo',
          ],
          image: {
            src: areaEsportivaImg,
            alt: 'Tigela de iogurte com frutas frescas e sementes sobre uma mesa de madeira.',
            objectPosition: '50% 50%',
          },
        },
        {
          id: 'organizacao-alimentar',
          number: '03',
          title: 'Organização alimentar',
          shortDescription: 'Rotina alimentar simples e organizada para comer bem sem passar horas na cozinha.',
          details:
            'Cardápio prático para a semana inteira, lista de compras e preparo simplificado e refeições rápidas para dias corridos, sem depender de delivery todos os dias.',
          focusPoints: [
            'Cardápio prático para a semana inteira',
            'Lista de compras e preparo simplificado',
            'Refeições rápidas para dias corridos',
          ],
          image: {
            src: areaOrganizacaoImg,
            alt: 'Ingredientes frescos organizados sobre uma mesa de madeira.',
            objectPosition: '50% 50%',
          },
        },
      ],
    },
    steps: {
      eyebrow: 'Como funciona',
      title: 'Comece o acompanhamento em 3 passos simples',
      subtitle: 'Você não precisa se preparar. Basta falar com Yajaira Correa no WhatsApp.',
      items: [
        {
          step: '01',
          title: 'Conversa inicial',
          description: 'Agendamento de uma conversa inicial para conhecer sua história, sua rotina e seus objetivos.',
        },
        {
          step: '02',
          title: 'Plano personalizado',
          description: 'Montagem de um plano alimentar feito para a sua rotina e para os seus sintomas da SOP.',
        },
        {
          step: '03',
          title: 'Acompanhamento',
          description: 'Consultas de retorno para ajustar o plano conforme a sua evolução e manter o resultado.',
        },
      ],
    },
    differentials: {
      eyebrow: 'Diferenciais',
      title: 'Por que acompanhar com Yajaira Correa',
      subtitle: 'Um acompanhamento próximo, com método e sem promessas milagrosas.',
      image: {
        src: diferenciaisImg,
        alt: 'Ingredientes frescos e caderno de receitas organizados sobre uma mesa de madeira.',
        objectPosition: '50% 50%',
      },
      items: [
        {
          number: '01',
          title: 'Escuta de verdade',
          description: 'Antes de qualquer plano, Yajaira Correa escuta a sua história, os seus sintomas e a sua rotina.',
        },
        {
          number: '02',
          title: 'Plano sem radicalismo',
          description: 'Nada de dieta maluca ou proibição total. O plano é feito para a sua vida real e cabe no seu dia a dia.',
        },
        {
          number: '03',
          title: 'Acompanhamento contínuo',
          description: 'Você não fica sozinha depois da primeira consulta. Os ajustes acontecem ao longo do acompanhamento.',
        },
        {
          number: '04',
          title: 'Foco em SOP e SOMP',
          description: 'Um olhar especializado para mulheres com SOP que querem emagrecer e viver com mais energia.',
        },
      ],
    },
    modalities: {
      eyebrow: 'Atendimento',
      title: 'Atendimento online, onde você estiver',
      subtitle:
        'A consulta online tem a mesma atenção de um atendimento presencial e o acompanhamento continua entre as consultas.',
      items: [
        {
          id: 'presencial',
          enabled: false,
          label: 'Encontro em consultório',
          title: 'Atendimento presencial',
          description: 'Consulta presencial com foco no cuidado nutricional e na rotina alimentar.',
          ctaLabel: 'Tenho interesse no presencial',
          image: {
            src: modalidadePresencialImg,
            alt: 'Consultório nutricionista claro, com mesa de madeira, plantas e cadeira em ambiente acolhedor.',
            objectPosition: '50% 45%',
          },
        },
        {
          id: 'online',
          enabled: true,
          label: 'Videochamada de onde estiver',
          title: 'Atendimento Online',
          description: 'Consulta por videochamada, com a mesma atenção de um atendimento presencial e acompanhamento entre as consultas.',
          ctaLabel: 'Tenho interesse no online',
          image: {
            src: modalidadeOnlineImg,
            alt: 'Caderno aberto ao lado de bowl com frutas, vegetais e sementes sobre mesa de madeira.',
            objectPosition: '50% 50%',
          },
        },
      ],
    },
    plans: {
      eyebrow: 'Planos de acompanhamento',
      title: 'Escolha o acompanhamento ideal para você',
      subtitle: 'Os valores abaixo são ilustrativos e serão confirmados com Yajaira Correa no primeiro contato.',
      illustrativeNote: 'Valores ilustrativos e sujeitos a confirmação no primeiro contato.',
      featureCatalog: [
        { id: 'avaliacao-completa', label: 'Consulta detalhada de rotina, saúde e objetivos' },
        { id: 'plano-individualizado', label: 'Plano alimentar individualizado para SOP com substituições' },
        { id: 'guia-organizacao', label: 'Guia prático de compras e organização semanal' },
        { id: 'material-digital', label: 'Material digital de apoio após a consulta' },
        { id: 'retorno-ajustes', label: 'Consultas de retorno para revisão e ajustes' },
        { id: 'canal-duvidas', label: 'Canal de dúvidas entre consultas em dias úteis' },
      ],
      items: [
        {
          id: 'acompanhamento-inicial',
          name: 'Acompanhamento Inicial',
          purpose: 'Ponto de partida',
          price: 'R$ 290',
          priceNote: 'Valor ilustrativo · consulta única',
          description:
            'Indicado para mapear sua rotina atual, estruturar as primeiras escolhas e sair com um planejamento claro e aplicável.',
          includedFeatureIds: [
            'avaliacao-completa',
            'plano-individualizado',
            'guia-organizacao',
            'material-digital',
          ],
          ctaLabel: 'Escolher plano Inicial',
        },
        {
          id: 'acompanhamento-continuo',
          name: 'Acompanhamento Contínuo',
          purpose: 'Acompanhamento contínuo',
          price: 'R$ 690',
          priceNote: 'Valor ilustrativo · ciclo trimestral',
          description:
            'Pensado para acompanhar sua adaptação ao plano inicial, revisar dificuldades do cotidiano e calibrar estratégias.',
          highlight: true,
          includedFeatureIds: [
            'avaliacao-completa',
            'plano-individualizado',
            'guia-organizacao',
            'material-digital',
            'retorno-ajustes',
            'canal-duvidas',
          ],
          ctaLabel: 'Escolher plano Contínuo',
        },
        {
          id: 'acompanhamento-completo',
          name: 'Acompanhamento Completo',
          purpose: 'Suporte próximo por 3 meses',
          price: 'R$ 1.190',
          priceNote: 'Valor ilustrativo · ciclo trimestral',
          description:
            'Voltado a quem busca evolução contínua, ajustes recorrentes de rotina e suporte próximo em todas as fases.',
          includedFeatureIds: [
            'avaliacao-completa',
            'plano-individualizado',
            'guia-organizacao',
            'material-digital',
            'retorno-ajustes',
            'canal-duvidas',
          ],
          ctaLabel: 'Escolher plano Completo',
        },
      ],
    },
    testimonials: {
      eyebrow: 'Depoimentos',
      title: 'Relatos de pacientes',
      subtitle: 'Espaço reservado para depoimentos reais e devidamente autorizados.',
      items: [],
    },
    preContact: {
      eyebrow: 'Pré-contato',
      title: 'Em que Yajaira Correa pode ajudar?',
      subtitle: 'Responda 3 perguntas rápidas e fale com Yajaira Correa no WhatsApp com tudo pronto.',
      stepTitles: [
        'Qual é o principal objetivo do contato?',
        'Qual modalidade você prefere?',
        'Qual é o melhor período para retorno?',
      ],
      objectives: [
        'Emagrecer com SOP',
        'Controlar o açúcar no sangue',
        'Organizar minha alimentação',
        'Outro objetivo',
      ],
      modalityOptions: ['Atendimento online', 'Ainda estou avaliando'],
      periodOptions: ['Manhã', 'Tarde', 'Início da noite'],
      demoNotice: 'Sua mensagem será organizada e aberta no WhatsApp para enviar.',
      labels: {
        back: 'Voltar',
        next: 'Avançar',
        finish: 'Ver mensagem organizada',
        edit: 'Alterar escolhas',
        copy: 'Copiar prévia',
        copied: 'Prévia copiada',
        whatsapp: 'Abrir no WhatsApp',
        nameLabel: 'Seu nome (opcional)',
        namePlaceholder: 'Como gostaria de ser chamada',
        notesLabel: 'Algo breve que queira acrescentar (opcional)',
        notesPlaceholder: 'Exemplo: preferência por determinado dia da semana.',
        planPrefix: 'Modalidade consultada',
      },
    },
    faq: {
      eyebrow: 'Dúvidas frequentes',
      title: 'Perguntas sobre o atendimento.',
      subtitle: 'Esclarecimentos diretos sobre o funcionamento da consulta, o formato online e a organização inicial.',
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
    finalCta: {
      eyebrow: 'Próximo passo',
      title: 'Pronta para viver com mais leveza com SOP?',
      subtitle: 'Fale com Yajaira Correa no WhatsApp e comece o acompanhamento nutricional feito para você.',
      ctaLabel: 'Quero conversar no WhatsApp',
      href: '#pre-contato',
    },
  },
  contact: {
    whatsapp: {
      number: '5554991805051',
      display: '(54) 99180-5051',
      defaultMessage: 'Olá Yajaira, gostaria de conversar sobre o acompanhamento nutricional para SOP.',
      baseUrl: '',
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
  location: {
    eyebrow: 'Localização',
    title: 'Onde acontece o atendimento',
    subtitle: 'Atendimento online para mulheres com SOP e SOMP, de onde você estiver.',
    addressConfirmed: false,
    demoTitle: 'Localização demonstrativa — endereço configurável',
    demoSubtitle:
      'No ambiente demonstrativo, nenhum endereço real é atribuído. Ao personalizar este modelo, insira aqui o endereço confirmado do consultório para ativar o mapa e as rotas.',
    demoMapLabel: 'Mapa demonstrativo (sem endereço configurado).',
    clinicName: '',
    address: {
      street: '',
      complement: '',
      cityState: '',
      zipCode: '',
    },
    reference: '',
    image: {
      src: localizacaoAmbienteImg,
      alt: 'Espaço de consulta iluminado e acolhedor',
      caption: 'Ambiente ilustrativo de consultório.',
    },
    map: {
      center: null,
      zoom: 16,
      demoCenter: { lat: -14.235, lng: -51.9253 },
      demoZoom: 4,
      mapId: 'DEMO_MAP_ID',
    },
    routeLinks: [
      { id: 'google-maps', label: 'Google Maps', url: '' },
      { id: 'waze', label: 'Waze', url: '' },
    ],
  },
  settings: {
    demoMode: false,
    demoNotice: 'Prévia do site de Yajaira Correa, nutricionista da SOP e SOMP.',
    demoActionNotices: {
      whatsapp: 'Para agendar, fale com Yajaira Correa pelo WhatsApp.',
      instagram: 'Para conhecer o trabalho de Yajaira Correa, visite o Instagram @nutricionistadasop.',
      maps: 'Nenhum endereço presencial configurado. O atendimento é online.',
    },
    headerCtaLabel: 'Agendar consulta',
    navigation: [
      { label: 'Quem é Yajaira', href: '#apresentacao', sectionKey: 'presentation' },
      { label: 'Como funciona', href: '#etapas', sectionKey: 'steps' },
      { label: 'Atendimento', href: '#modalidades', sectionKey: 'modalities' },
      { label: 'Contato', href: '#pre-contato', sectionKey: 'preContact' },
    ],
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

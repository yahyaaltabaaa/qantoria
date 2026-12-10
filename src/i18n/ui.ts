import type { LocaleCode } from './locales';

export const ui = {
  en: {
    nav: {
      packages: 'Packages',
      destinations: 'Destinations',
      services: 'Services',
      tools: 'Travel tools',
      about: 'About',
      contact: 'Contact',
    },
    menu: 'Menu',
    whatsapp: 'Plan your trip',
    heroEyebrow: 'A more thoughtful way to travel',
    heroTitle: 'Syria, beyond the expected.',
    heroDescription: 'Discover the stories, places, and people of Syria with a local team that makes every detail feel effortless.',
    explorePackages: 'Explore our journeys',
    sectionEyebrow: 'Made for the way you travel',
    sectionTitle: 'A journey shaped around you.',
    sectionDescription: 'From your first question to the final mile, thoughtful local expertise makes the difference.',
    revealLabel: 'Your journey, made personal',
    revealTitle: 'Local knowledge. Lasting memories.',
    revealDescription: 'Explore at your pace with considered itineraries, trusted local partners, and practical support whenever you need it.',
    languageLabel: 'Choose language',
    footerTagline: 'Thoughtful journeys through Syria.',
  },
  ar: {
    nav: {
      packages: 'الرحلات',
      destinations: 'الوجهات',
      services: 'الخدمات',
      tools: 'أدوات السفر',
      about: 'من نحن',
      contact: 'اتصل بنا',
    },
    menu: 'القائمة',
    whatsapp: 'خطّط لرحلتك',
    heroEyebrow: 'طريقة أدفأ لاكتشاف العالم',
    heroTitle: 'سوريا، كما لم تعرفها من قبل.',
    heroDescription: 'اكتشف حكايات سوريا وأماكنها وأهلها مع فريق محلي يهتم بكل التفاصيل لتسافر براحة.',
    explorePackages: 'اكتشف رحلاتنا',
    sectionEyebrow: 'مصممة على طريقتك',
    sectionTitle: 'رحلة تبدأ منك.',
    sectionDescription: 'من أول سؤال حتى آخر محطة، تصنع الخبرة المحلية المدروسة فرقاً حقيقياً.',
    revealLabel: 'رحلتك، بتفاصيلك',
    revealTitle: 'خبرة محلية. ذكريات تدوم.',
    revealDescription: 'استكشف سوريا بإيقاعك مع مسارات مدروسة وشركاء موثوقين ومساعدة عملية عند الحاجة.',
    languageLabel: 'اختر اللغة',
    footerTagline: 'رحلات مدروسة في سوريا.',
  },
  fr: {
    nav: {
      packages: 'Voyages',
      destinations: 'Destinations',
      services: 'Services',
      tools: 'Outils de voyage',
      about: 'À propos',
      contact: 'Contact',
    },
    menu: 'Menu',
    whatsapp: 'Préparer mon voyage',
    heroEyebrow: 'Une autre façon de voyager',
    heroTitle: 'La Syrie, au-delà des idées reçues.',
    heroDescription: 'Découvrez les histoires, les lieux et les habitants de la Syrie avec une équipe locale attentive à chaque détail.',
    explorePackages: 'Découvrir nos voyages',
    sectionEyebrow: 'Pensé pour votre voyage',
    sectionTitle: 'Un voyage qui vous ressemble.',
    sectionDescription: 'De votre première question au dernier trajet, l’expertise locale fait toute la différence.',
    revealLabel: 'Votre voyage, en toute simplicité',
    revealTitle: 'Expertise locale. Souvenirs durables.',
    revealDescription: 'Explorez à votre rythme grâce à des itinéraires soignés, des partenaires de confiance et une aide concrète.',
    languageLabel: 'Choisir la langue',
    footerTagline: 'Des voyages réfléchis en Syrie.',
  },
  de: {
    nav: {
      packages: 'Reisen',
      destinations: 'Reiseziele',
      services: 'Services',
      tools: 'Reise-Tools',
      about: 'Über uns',
      contact: 'Kontakt',
    },
    menu: 'Menü',
    whatsapp: 'Reise planen',
    heroEyebrow: 'Reisen mit mehr Weitblick',
    heroTitle: 'Syrien, jenseits des Erwarteten.',
    heroDescription: 'Entdecken Sie Syriens Geschichten, Orte und Menschen mit einem lokalen Team, das an jedes Detail denkt.',
    explorePackages: 'Unsere Reisen entdecken',
    sectionEyebrow: 'Für Ihre Art zu reisen',
    sectionTitle: 'Eine Reise, die zu Ihnen passt.',
    sectionDescription: 'Von der ersten Frage bis zum letzten Wegstück macht lokale Erfahrung den Unterschied.',
    revealLabel: 'Ihre Reise, persönlich gestaltet',
    revealTitle: 'Lokales Wissen. Bleibende Erinnerungen.',
    revealDescription: 'Entdecken Sie das Land in Ihrem Tempo – mit durchdachten Routen, verlässlichen Partnern und persönlicher Hilfe.',
    languageLabel: 'Sprache wählen',
    footerTagline: 'Sorgfältig geplante Reisen durch Syrien.',
  },
} satisfies Record<LocaleCode, {
  nav: Record<'packages' | 'destinations' | 'services' | 'tools' | 'about' | 'contact', string>;
  menu: string;
  whatsapp: string;
  heroEyebrow: string;
  heroTitle: string;
  heroDescription: string;
  explorePackages: string;
  sectionEyebrow: string;
  sectionTitle: string;
  sectionDescription: string;
  revealLabel: string;
  revealTitle: string;
  revealDescription: string;
  languageLabel: string;
  footerTagline: string;
}>;

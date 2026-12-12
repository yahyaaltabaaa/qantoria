import type { LocaleCode } from './locales';

export interface SiteCopy {
  brandName: string;
  brandTagline: string;
  nav: {
    home: string;
    tools: string;
    packages: string;
    destinations: string;
    about: string;
    contact: string;
    planCta: string;
    services: string;
    guides: string;
    planMenu: string;
    allTools: string;
    checklist: string;
    from: string;
    faq: string;
    talkCta: string;
    openMenu: string;
    closeMenu: string;
    language: string;
    primaryNav: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    quickBarLabel: string;
    pulseDate: string;
  };
  pulse: {
    currencyLabel: string;
    currencyValue: string;
    visaLabel: string;
    visaValue: string;
    borderLabel: string;
    borderValue: string;
    simLabel: string;
    simValue: string;
  };
  toolsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    openTool: string;
    cards: {
      currency: { badge: string; title: string; desc: string };
      visa: { badge: string; title: string; desc: string };
      sim: { badge: string; title: string; desc: string };
      planner: { badge: string; title: string; desc: string };
    };
  };
  packagesSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    viewAll: string;
    viewItinerary: string;
    fromLabel: string;
    daysLabel: string;
    partnerNote: string;
  };
  destinationsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    exploreAll: string;
    idealStay: string;
  };
  trustSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    points: { title: string; desc: string }[];
    cta: string;
  };
  footer: {
    about: string;
    toolsCol: string;
    exploreCol: string;
    contactCol: string;
    independentNote: string;
    creditsLabel: string;
    rights: string;
  };
  common: {
    verifiedDec2026: string;
    requestQuote: string;
    backToTools: string;
    backToPackages: string;
    copySummary: string;
    copied: string;
    sendEmail: string;
    perPerson: string;
    disclaimerTitle: string;
  };
}

export const uiCopy: Record<LocaleCode, SiteCopy> = {
  en: {
    brandName: 'QANTORIA',
    brandTagline: 'Syria Travel Intelligence & Curated Journeys',
    nav: {
      home: 'Home',
      tools: '2026 Tools',
      packages: 'Journeys',
      destinations: 'Destinations',
      about: 'About',
      contact: 'Contact',
      planCta: 'Plan My Trip',
      services: 'Services',
      guides: 'Guides',
      planMenu: 'Plan your trip',
      allTools: 'All tools',
      checklist: 'Pre-departure checklist',
      from: 'Travel from your country',
      faq: 'FAQ',
      talkCta: 'Talk to an expert',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      language: 'Choose language',
      primaryNav: 'Primary navigation',
    },
    hero: {
      badge: 'Syria, thoughtfully planned · December 2026',
      title: 'A clearer way to travel through Syria.',
      subtitle:
        'Practical 2026 guidance, carefully planned journeys, and local expertise — brought together for a considered way to explore Syria.',
      ctaPrimary: 'Explore Travel Tools',
      ctaSecondary: 'Plan a Curated Journey',
      quickBarLabel: '2026 Travel Utilities',
      pulseDate: 'Field-Verified · Dec 2026',
    },
    pulse: {
      currencyLabel: '2026 New SYP Rate',
      currencyValue: '~122 New SYP / $1 USD',
      visaLabel: 'Visa Policy (Nov 13 Update)',
      visaValue: 'VOA open for US, UK & EU',
      borderLabel: 'Lebanon Masnaa Border',
      borderValue: '07:00 – 00:00 daily',
      simLabel: 'Connectivity Reality',
      simValue: 'Local SIM best · Transit eSIMs fail inside',
    },
    toolsSection: {
      eyebrow: 'Live 2026 Utilities',
      title: 'The essentials, gathered in one place.',
      subtitle:
        'Clear tools for 2026 currency, entry requirements, mobile connectivity, and the practical shape of your journey.',
      openTool: 'Open tool',
      cards: {
        currency: {
          badge: 'New 2026 Redenomination',
          title: 'New SYP Currency Converter & 6-Note Guide',
          desc: 'Convert USD, EUR, GBP, SAR, AED & TRY to New SYP (2 zeros removed) and inspect all 6 new 2026 banknotes.',
        },
        visa: {
          badge: 'Nov–Dec 2026 Rules',
          title: 'Syria Visa & Border Crossing Checker',
          desc: 'Check nationality visa-on-arrival fees in USD cash, DAM Airport, Masnaa (Lebanon), and Jaber (Jordan) hours.',
        },
        sim: {
          badge: 'Zero-Hype Comparison',
          title: 'Honest SIM vs. eSIM Comparator',
          desc: 'See why Airalo & Holafly only cover Lebanon/Jordan transit—and compare Syriatel/MTN vs. niche Syria eSIMs.',
        },
        planner: {
          badge: 'Route Planner',
          title: 'Syria Route & Budget Planner',
          desc: 'Choose your cities, travel pace, and comfort level to shape a considered itinerary and partner brief.',
        },
      },
    },
    packagesSection: {
      eyebrow: 'Curated Journeys',
      title: 'Journeys shaped with care and local knowledge.',
      subtitle:
        'Considered itineraries, clear arrangements, and experienced local partners across Damascus, Aleppo, and the wider country.',
      viewAll: 'View all journeys',
      viewItinerary: 'View itinerary',
      fromLabel: 'From',
      daysLabel: 'Days',
      partnerNote: 'Delivered locally by licensed Syrian travel partners.',
    },
    destinationsSection: {
      eyebrow: 'Destinations 2026',
      title: 'From Umayyad courtyards to Silk Road citadels.',
      subtitle: 'Six essential regions, with clear guidance on pace and the character of each stay.',
      exploreAll: 'Explore all destinations',
      idealStay: 'Ideal stay',
    },
    trustSection: {
      eyebrow: 'How Qantoria Works',
      title: 'Good preparation, then a journey that feels considered.',
      subtitle:
        'Use Qantoria to understand the practical details, refine your route, and choose local support when it is useful.',
      points: [
        {
          title: 'Practical 2026 Information',
          desc: 'Clear guidance for currency, entry, mobile service, and routes — freely available in four languages.',
        },
        {
          title: 'Local Expertise',
          desc: 'Connect with licensed Syrian partners for private transfers, cultural guides, and carefully matched accommodation.',
        },
        {
          title: 'One Clear Trip Brief',
          desc: 'Prepare your dates, route, preferences, and budget, then share a polished brief by email.',
        },
      ],
      cta: 'Plan Your Journey',
    },
    footer: {
      about:
        'Boutique Syria travel planning, practical 2026 guidance, and carefully selected local partners — in English, Arabic, French, and German.',
      toolsCol: '2026 Travel Tools',
      exploreCol: 'Explore Syria',
      contactCol: 'Direct Desk',
      independentNote: 'Thoughtful Syria planning, useful local connections, and clear trip details.',
      creditsLabel: 'Photography Credits (Wikimedia Commons CC)',
      rights: '© 2026 Qantoria. All rights reserved.',
    },
    common: {
      verifiedDec2026: 'Verified December 2026',
      requestQuote: 'Request a Quote',
      backToTools: 'All 2026 Tools',
      backToPackages: 'All Journeys',
      copySummary: 'Copy Trip Summary',
      copied: 'Copied!',
      sendEmail: 'Send Trip Details',
      perPerson: 'per person',
      disclaimerTitle: 'Field Verification Notice',
    },
  },
  ar: {
    brandName: 'قنتوريا',
    brandTagline: 'منصة السفر الذكي والرحلات المختارة إلى سوريا',
    nav: {
      home: 'الرئيسية',
      tools: 'أدوات 2026',
      packages: 'الرحلات',
      destinations: 'الوجهات',
      about: 'عن قنتوريا',
      contact: 'تواصل معنا',
      planCta: 'خطط رحلتك',
      services: 'الخدمات',
      guides: 'الأدلة',
      planMenu: 'خطّط رحلتك',
      allTools: 'كل الأدوات',
      checklist: 'قائمة التجهيز قبل السفر',
      from: 'السفر حسب بلدك',
      faq: 'الأسئلة الشائعة',
      talkCta: 'تحدّث مع خبير',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
      language: 'اختيار اللغة',
      primaryNav: 'القائمة الرئيسية',
    },
    hero: {
      badge: 'سوريا بخط سير هادئ ومدروس · ديسمبر 2026',
      title: 'طريقة أوضح للتجول في سوريا.',
      subtitle:
        'معلومات عملية لعام 2026، رحلات مختارة بعناية، ومعرفة محلية تجمع لك التفاصيل لاكتشاف سوريا براحة ووضوح.',
      ctaPrimary: 'استكشف أدوات السفر',
      ctaSecondary: 'خطط رحلتك المختارة',
      quickBarLabel: 'أدوات السفر 2026',
      pulseDate: 'بيانات ميدانية · ديسمبر 2026',
    },
    pulse: {
      currencyLabel: 'سعر الليرة الجديدة 2026',
      currencyValue: '~122 ليرة جديدة / 1 دولار',
      visaLabel: 'تحديث التأشيرات (13 نوفمبر)',
      visaValue: 'عند الوصول لأمريكا وبريطانيا وأوروبا',
      borderLabel: 'معبر المصنع / جديدة يابوس',
      borderValue: 'يومياً 07:00 – 00:00',
      simLabel: 'حقيقة الإنترنت والاتصال',
      simValue: 'الشريحة المحلية الأفضل · eSIM الترانزيت لا تعمل بالداخل',
    },
    toolsSection: {
      eyebrow: 'أدوات 2026 التفاعلية',
      title: 'التفاصيل الأساسية، في مكان واحد.',
      subtitle:
        'أدوات واضحة للعملة الجديدة والمتطلبات والإتصالات، ولتحديد شكل الرحلة العملية في عام 2026.',
      openTool: 'افتح الأداة',
      cards: {
        currency: {
          badge: 'العملة الجديدة 2026',
          title: 'محوّل الليرة السورية الجديدة ودليل الفئات الـ 6',
          desc: 'حوّل من الدولار واليورو والريال والدرهم إلى الليرة الجديدة (بعد حذف صفرين) وتعرّف على الأوراق الـ 6 الجديدة.',
        },
        visa: {
          badge: 'تحديثات نوفمبر–ديسمبر 2026',
          title: 'فاحص التأشيرات وساعات المعابر الحدودية',
          desc: 'اعرف رسوم التأشيرة عند الوصول حسب جنسيتك وساعات عمل مطار دمشق ومعبر المصنع (لبنان) ومعبر جابر (الأردن).',
        },
        sim: {
          badge: 'مقارنة صادقة بلا تسويق وهمي',
          title: 'مقارنة شريحة SIM المحلية مقابل eSIM',
          desc: 'اكتشف لماذا لا تعمل Airalo وHolafly داخل سوريا، وقارن بين Syriatel وMTN وشرائح eSIM المتخصصة.',
        },
        planner: {
          badge: 'مخطط المسار',
          title: 'مخطط المسار والميزانية في سوريا',
          desc: 'اختر المدن وإيقاع السفر ومستوى الراحة لتكوين برنامج مدروس ومختصر جاهز لمناقشته مع الشريك المحلي.',
        },
      },
    },
    packagesSection: {
      eyebrow: 'رحلات مختارة',
      title: 'رحلات مصممة بعناية ومعرفة محلية.',
      subtitle:
        'برامج مدروسة وترتيبات واضحة وشركاء يقدمون الخبرة الميدانية في دمشق وحلب وخارجها.',
      viewAll: 'جميع الرحلات',
      viewItinerary: 'عرض البرنامج اليومي',
      fromLabel: 'ابتداءً من',
      daysLabel: 'أيام',
      partnerNote: 'تُنفّذ ميدانياً عبر شركاء سياحة سوريين مرخّصين.',
    },
    destinationsSection: {
      eyebrow: 'وجهات سوريا 2026',
      title: 'من بيوت الشام التراثية إلى قلاع طريق الحرير.',
      subtitle: 'ست وجهات أساسية مع إيقاع سفر ملائم وطابع واضح لكل إقامة.',
      exploreAll: 'استكشف جميع الوجهات',
      idealStay: 'المدة المثالية',
    },
    trustSection: {
      eyebrow: 'كيف تعمل قنتوريا؟',
      title: 'تحضير جيد، ورحلة تبدو مدروسة من البداية.',
      subtitle:
        'ابدأ بفهم التفاصيل العملية، حدّد مسارك، واختر المساعدة المحلية عندما تكون مفيدة لرحلتك.',
      points: [
        {
          title: 'معلومات عملية لعام 2026',
          desc: 'إرشادات واضحة للعملة والدخول والاتصال والمسارات، متاحة بالعربية والإنجليزية والفرنسية والألمانية.',
        },
        {
          title: 'خبرة محلية متخصصة',
          desc: 'تواصل مع شركاء سوريين مرخّصين للنقل الخاص والمرشدين الثقافيين والإقامة المختارة.',
        },
        {
          title: 'ملخص رحلة واحد واضح',
          desc: 'حدّد التواريخ والمسار والتفضيلات والميزانية، ثم شارك ملخصاً منسقاً عبر البريد الإلكتروني.',
        },
      ],
      cta: 'ابدأ تخطيط رحلتك',
    },
    footer: {
      about:
        'تخطيط فاخر بروح هادئة للسفر إلى سوريا، بإرشادات عملية لعام 2026 وشركاء محليين مختارين، بالعربية والإنجليزية والفرنسية والألمانية.',
      toolsCol: 'أدوات السفر 2026',
      exploreCol: 'استكشف سوريا',
      contactCol: 'مكتب التواصل',
      independentNote: 'تخطيط مدروس للسفر إلى سوريا وتوصيلات عملية وشركاء سياحيون مختارون.',
      creditsLabel: 'حقوق الصور الفوتوغرافية (ويكيميديا كومنز)',
      rights: '© 2026 قنتوريا (Qantoria). جميع الحقوق محفوظة.',
    },
    common: {
      verifiedDec2026: 'موثّق ديسمبر 2026',
      requestQuote: 'اطلب عرض السعر',
      backToTools: 'جميع أدوات 2026',
      backToPackages: 'جميع الرحلات',
      copySummary: 'نسخ ملخص الرحلة',
      copied: 'تم النسخ!',
      sendEmail: 'إرسال تفاصيل الرحلة',
      perPerson: 'للشخص',
      disclaimerTitle: 'ملاحظة التحقق الميداني',
    },
  },
  fr: {
    brandName: 'QANTORIA',
    brandTagline: 'Intelligence de Voyage & Circuits Choisis en Syrie',
    nav: {
      home: 'Accueil',
      tools: 'Outils 2026',
      packages: 'Circuits',
      destinations: 'Destinations',
      about: 'À propos',
      contact: 'Contact',
      planCta: 'Planifier',
      services: 'Services',
      guides: 'Guides',
      planMenu: 'Préparer votre voyage',
      allTools: 'Tous les outils',
      checklist: 'Checklist avant le départ',
      from: 'Depuis votre pays',
      faq: 'FAQ',
      talkCta: 'Parler à un expert',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
      language: 'Choisir la langue',
      primaryNav: 'Navigation principale',
    },
    hero: {
      badge: 'Voyager en Syrie, avec calme et précision · Décembre 2026',
      title: 'Une autre façon de découvrir la Syrie.',
      subtitle:
        'Conseils pratiques pour 2026, circuits soigneusement composés et connaissance du terrain réunies pour préparer votre voyage avec sérénité.',
      ctaPrimary: 'Découvrir les outils',
      ctaSecondary: 'Composer mon circuit',
      quickBarLabel: 'Outils voyage 2026',
      pulseDate: 'Vérifié sur le terrain · Déc. 2026',
    },
    pulse: {
      currencyLabel: 'Nouvelle SYP 2026',
      currencyValue: '~122 Nouvelles SYP / 1 $',
      visaLabel: 'Visas (MàJ 13 nov.)',
      visaValue: 'À l’arrivée (UE, US, UK)',
      borderLabel: 'Frontière Liban (Masnaa)',
      borderValue: '07h00 – 00h00 tous les jours',
      simLabel: 'Connectivité réelle',
      simValue: 'SIM locale idéale · eSIM transit inactives',
    },
    toolsSection: {
      eyebrow: 'Utilitaires 2026',
      title: 'Les essentiels réunis au même endroit.',
      subtitle:
        'Des outils clairs pour la monnaie, les formalités, la connexion mobile et les grandes lignes de votre itinéraire.',
      openTool: 'Ouvrir l’outil',
      cards: {
        currency: {
          badge: 'Nouvelle Monnaie 2026',
          title: 'Convertisseur Nouvelle SYP & Guide des 6 Billets',
          desc: 'Convertissez EUR, USD, GBP, SAR, AED et TRY en Nouvelle SYP (2 zéros retirés) et découvrez les 6 nouveaux billets.',
        },
        visa: {
          badge: 'Règles Nov–Déc 2026',
          title: 'Vérificateur Visa & Postes Frontières',
          desc: 'Frais de visa à l’arrivée en espèces USD par nationalité, aéroport de Damas, Masnaa (Liban) et Jaber (Jordanie).',
        },
        sim: {
          badge: 'Comparatif Transparent',
          title: 'Comparateur SIM Locale vs eSIM',
          desc: 'Pourquoi Airalo et Holafly ne couvrent que le transit, et comment choisir entre Syriatel/MTN et les eSIM spécialisées.',
        },
        planner: {
          badge: 'Itinéraire sur mesure',
          title: 'Planificateur d’Itinéraire & Budget Syrie',
          desc: 'Choisissez vos villes, votre rythme et votre confort pour composer un voyage cohérent et préparer votre demande.',
        },
      },
    },
    packagesSection: {
      eyebrow: 'Circuits sélectionnés',
      title: 'Des circuits composés avec soin et connaissance locale.',
      subtitle:
        'Des itinéraires réfléchis, des prestations lisibles et des partenaires locaux expérimentés à Damas, Alep et ailleurs.',
      viewAll: 'Tous les circuits',
      viewItinerary: 'Voir le programme',
      fromLabel: 'À partir de',
      daysLabel: 'Jours',
      partnerNote: 'Opéré localement par des partenaires syriens agréés.',
    },
    destinationsSection: {
      eyebrow: 'Destinations 2026',
      title: 'Des cours omeyyades aux citadelles de la Route de la Soie.',
      subtitle: 'Six régions essentielles, avec des repères clairs sur la durée et le rythme du séjour.',
      exploreAll: 'Toutes les destinations',
      idealStay: 'Séjour idéal',
    },
    trustSection: {
      eyebrow: 'Comment fonctionne Qantoria',
      title: 'Bien préparer votre voyage pour mieux le vivre.',
      subtitle:
        'Utilisez Qantoria pour comprendre les détails pratiques, affiner votre itinéraire et solliciter un soutien local quand il est utile.',
      points: [
        {
          title: 'Informations pratiques 2026',
          desc: 'Des repères clairs sur la monnaie, les formalités, la connexion mobile et les itinéraires, disponibles en quatre langues.',
        },
        {
          title: 'Expertise locale',
          desc: 'Transferts privés, guides culturels et hébergements sélectionnés avec des partenaires syriens agréés.',
        },
        {
          title: 'Une fiche voyage claire',
          desc: 'Réunissez vos dates, villes, préférences et budget, puis partagez votre demande par e-mail.',
        },
      ],
      cta: 'Planifier mon voyage',
    },
    footer: {
      about:
        'Voyage sur mesure en Syrie, conseils pratiques 2026 et partenaires locaux sélectionnés — en quatre langues.',
      toolsCol: 'Outils 2026',
      exploreCol: 'Explorer la Syrie',
      contactCol: 'Contact Direct',
      independentNote: 'Préparation soignée de votre voyage en Syrie, recommandations utiles et partenaires locaux sélectionnés.',
      creditsLabel: 'Crédits photo (Wikimedia Commons CC)',
      rights: '© 2026 Qantoria. Tous droits réservés.',
    },
    common: {
      verifiedDec2026: 'Vérifié décembre 2026',
      requestQuote: 'Demander un devis',
      backToTools: 'Tous les outils 2026',
      backToPackages: 'Tous les circuits',
      copySummary: 'Copier le résumé',
      copied: 'Copié !',
      sendEmail: 'Envoyer les détails',
      perPerson: 'par personne',
      disclaimerTitle: 'Note de vérification terrain',
    },
  },
  de: {
    brandName: 'QANTORIA',
    brandTagline: 'Syrien-Reiseintelligenz & Kuratierte Reisen',
    nav: {
      home: 'Start',
      tools: 'Tools 2026',
      packages: 'Reisen',
      destinations: 'Ziele',
      about: 'Über uns',
      contact: 'Kontakt',
      planCta: 'Reise planen',
      services: 'Leistungen',
      guides: 'Ratgeber',
      planMenu: 'Reise vorbereiten',
      allTools: 'Alle Tools',
      checklist: 'Checkliste vor der Abreise',
      from: 'Anreise nach Land',
      faq: 'FAQ',
      talkCta: 'Beratung anfragen',
      openMenu: 'Menü öffnen',
      closeMenu: 'Menü schließen',
      language: 'Sprache wählen',
      primaryNav: 'Hauptnavigation',
    },
    hero: {
      badge: 'Syrien mit Ruhe und Präzision planen · Dezember 2026',
      title: 'Eine klarere Art, Syrien zu erleben.',
      subtitle:
        'Praktische Informationen für 2026, sorgfältig geplante Reisen und lokales Wissen — alles für eine ruhige, gut vorbereitete Entdeckung.',
      ctaPrimary: 'Reise-Tools entdecken',
      ctaSecondary: 'Reise individuell planen',
      quickBarLabel: 'Reise-Tools 2026',
      pulseDate: 'Praxisgeprüft · Dez. 2026',
    },
    pulse: {
      currencyLabel: 'Neue SYP 2026 Kurs',
      currencyValue: '~122 Neue SYP / 1 USD',
      visaLabel: 'Visaregeln (13. Nov.)',
      visaValue: 'Bei Ankunft (EU, US, UK)',
      borderLabel: 'Grenze Libanon (Masnaa)',
      borderValue: 'Täglich 07:00 – 00:00',
      simLabel: 'Mobilfunk-Realität',
      simValue: 'Lokale SIM top · Transit-eSIMs offline',
    },
    toolsSection: {
      eyebrow: 'Live-Tools 2026',
      title: 'Die wesentlichen Fragen, an einem Ort.',
      subtitle:
        'Klare Werkzeuge für Währung, Einreise, Mobilfunk und die praktische Gestaltung Ihrer Reiseroute.',
      openTool: 'Tool öffnen',
      cards: {
        currency: {
          badge: 'Währungsreform 2026',
          title: 'Neue SYP Währungsrechner & 6-Scheine-Guide',
          desc: 'Rechnen Sie EUR, USD, GBP, SAR, AED & TRY in Neue SYP um (2 Nullen gestrichen) und prüfen Sie alle 6 Banknoten.',
        },
        visa: {
          badge: 'Stand Nov–Dez 2026',
          title: 'Syrien Visa- & Grenzübergangs-Checker',
          desc: 'Visa-on-Arrival-Gebühren in USD-Bargeld nach Nationalität sowie Zeiten für Flughafen Damaskus, Masnaa & Jaber.',
        },
        sim: {
          badge: 'Ehrlicher Vergleich',
          title: 'Lokale SIM vs. eSIM Vergleich',
          desc: 'Warum Airalo & Holafly nur im Libanon/Jordanien-Transit funktionieren — und was in Syrien wirklich läuft.',
        },
        planner: {
          badge: 'Individuelle Route',
          title: 'Syrien Routen- & Budgetplaner',
          desc: 'Wählen Sie Städte, Reisetempo und Komfort für eine stimmige Route und eine klare Anfrage an lokale Partner.',
        },
      },
    },
    packagesSection: {
      eyebrow: 'Kuratierte Reisen',
      title: 'Routen mit Sorgfalt und lokaler Erfahrung geplant.',
      subtitle:
        'Durchdachte Programme, klare Leistungen und erfahrene lokale Partner in Damaskus, Aleppo und darüber hinaus.',
      viewAll: 'Alle Reisen ansehen',
      viewItinerary: 'Reiseverlauf ansehen',
      fromLabel: 'Ab',
      daysLabel: 'Tage',
      partnerNote: 'Durchführung vor Ort durch lizenzierte syrische Partner.',
    },
    destinationsSection: {
      eyebrow: 'Reiseziele 2026',
      title: 'Von Damaszener Innenhöfen bis zu den Zitadellen der Seidenstraße.',
      subtitle: 'Sechs Schlüsselregionen mit realistischer Reisedauer und Tagesbudget.',
      exploreAll: 'Alle Reiseziele',
      idealStay: 'Empfohlen',
    },
    trustSection: {
      eyebrow: 'So funktioniert Qantoria',
      title: 'Gute Vorbereitung, damit Ihre Reise stimmig bleibt.',
      subtitle:
        'Nutzen Sie Qantoria, um praktische Details zu verstehen, Ihre Route zu verfeinern und lokale Unterstützung gezielt einzubinden.',
      points: [
        {
          title: 'Praktische Informationen 2026',
          desc: 'Klare Orientierung zu Währung, Einreise, Mobilfunk und Reiserouten — in vier Sprachen verfügbar.',
        },
        {
          title: 'Lokale Expertise',
          desc: 'Private Transfers, Kulturguides und ausgewählte Unterkünfte mit lizenzierten syrischen Partnern.',
        },
        {
          title: 'Ein klarer Reisebrief',
          desc: 'Termine, Städte, Wünsche und Budget bündeln sich in einer übersichtlichen Anfrage per E-Mail.',
        },
      ],
      cta: 'Meine Reise planen',
    },
    footer: {
      about:
        'Individuelle Syrien-Reiseplanung, praktische 2026-Informationen und ausgewählte lokale Partner — in vier Sprachen.',
      toolsCol: 'Tools 2026',
      exploreCol: 'Syrien entdecken',
      contactCol: 'Direktkontakt',
      independentNote: 'Sorgfältige Reisevorbereitung, praktische Empfehlungen und ausgewählte lokale Partner.',
      creditsLabel: 'Bildnachweise (Wikimedia Commons CC)',
      rights: '© 2026 Qantoria. Alle Rechte vorbehalten.',
    },
    common: {
      verifiedDec2026: 'Geprüft Dezember 2026',
      requestQuote: 'Angebot anfragen',
      backToTools: 'Alle Tools 2026',
      backToPackages: 'Alle Reisen',
      copySummary: 'Zusammenfassung kopieren',
      copied: 'Kopiert!',
      sendEmail: 'Reisedetails senden',
      perPerson: 'pro Person',
      disclaimerTitle: 'Hinweis zur Aktualität',
    },
  },
};

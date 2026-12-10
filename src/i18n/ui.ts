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
    },
    hero: {
      badge: 'Updated December 2026 · Independent Field Guide',
      title: 'Navigate Syria 2026 with Verified Clarity.',
      subtitle:
        'Live tools for the 2026 New Syrian Pound, updated visa & border rules, honest SIM vs. eSIM guidance, and curated journeys operated by licensed local partners.',
      ctaPrimary: 'Launch 2026 Travel Tools',
      ctaSecondary: 'Explore Curated Journeys',
      quickBarLabel: 'Instant 2026 Utilities',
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
      title: 'Four essential tools built for real ground conditions.',
      subtitle:
        'No outdated blog posts. Every calculator reflects late-2026 currency redenomination, border hours, and cash-only realities.',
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
          badge: 'Interactive Estimator',
          title: 'Syria Route & Budget Planner',
          desc: 'Pick cities, duration, and comfort tier for an instant USD + New SYP budget and a 1-click licensed partner brief.',
        },
      },
    },
    packagesSection: {
      eyebrow: 'Curated Partner Journeys',
      title: 'Handpicked itineraries, fulfilled by licensed Syrian operators.',
      subtitle:
        'Qantoria designs the intelligence and connects you directly with vetted, licensed ground operators in Damascus and Aleppo—transparent pricing, zero hidden markups.',
      viewAll: 'View all journeys',
      viewItinerary: 'View itinerary',
      fromLabel: 'Est. from',
      daysLabel: 'Days',
      partnerNote: 'Operated locally by vetted licensed Syrian ground partners.',
    },
    destinationsSection: {
      eyebrow: 'Destinations 2026',
      title: 'From Umayyad courtyards to Silk Road citadels.',
      subtitle: 'Six foundational regions with realistic travel pacing and base daily budget estimates.',
      exploreAll: 'Explore all destinations',
      idealStay: 'Ideal stay',
    },
    trustSection: {
      eyebrow: 'How Qantoria Works',
      title: 'Independent travel intelligence first. Vetted local execution when you need it.',
      subtitle:
        'We separate impartial field data from ground operations so you always get honest advice—whether you travel solo or book a private driver and historian.',
      points: [
        {
          title: '100% Independent Field Tools',
          desc: 'Free currency, visa, SIM, and route calculators updated for 2026 ground rules—no paywalls or fake eSIM hype.',
        },
        {
          title: 'Licensed Local Partner Handoff',
          desc: 'When you request a custom quote, your structured itinerary goes directly to vetted, licensed Syrian tour operators.',
        },
        {
          title: 'Zero Online Card Friction',
          desc: 'Built for Syria’s cash-first economy: clear USD cash budgets, transparent quotes, and direct email/WhatsApp coordination.',
        },
      ],
      cta: 'Build Your Custom Trip Brief',
    },
    footer: {
      about:
        'Independent 2026 Syria travel intelligence platform & curated partner journeys in English, Arabic, French, and German.',
      toolsCol: '2026 Travel Tools',
      exploreCol: 'Explore Syria',
      contactCol: 'Direct Desk',
      independentNote: 'Independent editorial & partner referral platform. Verify final border policies before departure.',
      creditsLabel: 'Photography Credits (Wikimedia Commons CC)',
      rights: '© 2026 Qantoria. All rights reserved.',
    },
    common: {
      verifiedDec2026: 'Verified December 2026',
      requestQuote: 'Request Partner Quote',
      backToTools: 'All 2026 Tools',
      backToPackages: 'All Journeys',
      copySummary: 'Copy Trip Summary',
      copied: 'Copied!',
      sendEmail: 'Send Brief to Partner Desk',
      perPerson: 'per person (est.)',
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
    },
    hero: {
      badge: 'محدّث ديسمبر 2026 · دليل ميداني مستقل',
      title: 'اكتشف سوريا 2026 بوضوح وبيانات حقيقية.',
      subtitle:
        'أدوات تفاعلية للعملة السورية الجديدة 2026، فحص التأشيرات والمعابر، مقارنة صادقة لشرائح الاتصال، ورحلات مختارة تُنفّذ عبر شركاء محليين مرخّصين.',
      ctaPrimary: 'استخدم أدوات السفر 2026',
      ctaSecondary: 'تصفّح الرحلات المختارة',
      quickBarLabel: 'أدوات السفر الفورية 2026',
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
      title: 'أربع أدوات عملية مبنية على الواقع الميداني الحقيقي.',
      subtitle:
        'لا مقالات قديمة ولا معلومات مضللة. كل أداة تعكس تحديثات أواخر 2026 للعملة الجديدة والمعابر والاتصالات والميزانية.',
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
          badge: 'حاسبة مسار وميزانية',
          title: 'مخطط المسار والميزانية في سوريا',
          desc: 'اختر المدن وعدد الأيام ومستوى الراحة لتحصل على ميزانية فورية بالدولار والليرة الجديدة وملخص جاهز للإرسال.',
        },
      },
    },
    packagesSection: {
      eyebrow: 'رحلات الشركاء المختارة',
      title: 'برامج منتقاة بعناية، تُنفّذ عبر مكاتب سورية مرخّصة.',
      subtitle:
        'قنتوريا تضع بين يديك المعرفة والتخطيط، وتربطك مباشرة بشركاء محليين موثوقين ومرخّصين في دمشق وحلب لتنفيذ رحلتك بشفافية كاملة.',
      viewAll: 'جميع الرحلات',
      viewItinerary: 'عرض البرنامج اليومي',
      fromLabel: 'تبدأ تقريباً من',
      daysLabel: 'أيام',
      partnerNote: 'تُنفّذ ميدانياً عبر شركاء سياحة سوريين مرخّصين.',
    },
    destinationsSection: {
      eyebrow: 'وجهات سوريا 2026',
      title: 'من بيوت الشام التراثية إلى قلاع طريق الحرير.',
      subtitle: 'ست وجهات أساسية مع مدة الإقامة المثالية وتقديرات الميزانية اليومية الواقعية.',
      exploreAll: 'استكشف جميع الوجهات',
      idealStay: 'المدة المثالية',
    },
    trustSection: {
      eyebrow: 'كيف تعمل قنتوريا؟',
      title: 'منصة معلومات مستقلة أولاً، وشبكة تنفيذ محلية مرخّصة عند حاجتك.',
      subtitle:
        'نفصل بين المعلومة الصادقة والتشغيل الميداني لتضمن نصيحة محايدة دائماً، سواء سافرت بشكل مستقل أو طلبت سيارة خاصة ومرشداً محترفاً.',
      points: [
        {
          title: 'أدوات ميدانية مجانية 100%',
          desc: 'حاسبات العملة والتأشيرة والإنترنت والميزانية محدّثة لواقع 2026 دون أي اشتراكات أو مبالغات تسويقية.',
        },
        {
          title: 'ربط مباشر مع شركاء مرخّصين',
          desc: 'عندما تطلب عرض سعر، يُرسل ملخص رحلتك المنظّم مباشرة إلى مكتب سياحي سوري مرخّص وموثوق.',
        },
        {
          title: 'مصممة لواقع الاقتصاد النقدي',
          desc: 'لا تعقيدات دفع إلكتروني مستحيلة: ميزانيات واضحة بالدولار النقدي وتنسيق مباشر وسريع عبر البريد.',
        },
      ],
      cta: 'جهّز ملخص رحلتك الآن',
    },
    footer: {
      about:
        'منصة مستقلة لمعلومات السفر الذكي إلى سوريا 2026 والرحلات المختارة باللغات العربية والإنجليزية والفرنسية والألمانية.',
      toolsCol: 'أدوات السفر 2026',
      exploreCol: 'استكشف سوريا',
      contactCol: 'مكتب التواصل',
      independentNote: 'منصة معلومات مستقلة ووسيط ربط مع شركاء سياحيين مرخّصين. يُنصح دائماً بمراجعة تحديثات الحدود قبل السفر.',
      creditsLabel: 'حقوق الصور الفوتوغرافية (ويكيميديا كومنز)',
      rights: '© 2026 قنتوريا (Qantoria). جميع الحقوق محفوظة.',
    },
    common: {
      verifiedDec2026: 'موثّق ديسمبر 2026',
      requestQuote: 'اطلب عرض سعر من الشريك',
      backToTools: 'جميع أدوات 2026',
      backToPackages: 'جميع الرحلات',
      copySummary: 'نسخ ملخص الرحلة',
      copied: 'تم النسخ!',
      sendEmail: 'إرسال الملخص لمكتب الشركاء',
      perPerson: 'للشخص (تقديري)',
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
    },
    hero: {
      badge: 'Mis à jour décembre 2026 · Guide indépendant',
      title: 'Explorez la Syrie 2026 avec des données fiables.',
      subtitle:
        'Outils interactifs pour la Nouvelle Livre Syrienne 2026, visas et frontières, comparatif SIM vs eSIM honnête et circuits opérés par des partenaires locaux agréés.',
      ctaPrimary: 'Ouvrir les outils 2026',
      ctaSecondary: 'Voir les circuits',
      quickBarLabel: 'Utilitaires instantanés 2026',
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
      title: 'Quatre outils conçus pour la réalité du terrain.',
      subtitle:
        'Fini les articles obsolètes. Chaque outil intègre la redénomination monétaire 2026, les horaires frontaliers et l’économie en espèces.',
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
          badge: 'Budget & Itinéraire',
          title: 'Planificateur d’Itinéraire & Budget Syrie',
          desc: 'Choisissez vos villes, votre durée et votre confort pour estimer votre budget USD + Nouvelle SYP en un clic.',
        },
      },
    },
    packagesSection: {
      eyebrow: 'Circuits Partenaires',
      title: 'Itinéraires sélectionnés, opérés par des agences syriennes agréées.',
      subtitle:
        'Qantoria vous fournit l’intelligence de voyage et vous relie directement à des opérateurs locaux vérifiés à Damas et Alep.',
      viewAll: 'Tous les circuits',
      viewItinerary: 'Voir le programme',
      fromLabel: 'À partir de',
      daysLabel: 'Jours',
      partnerNote: 'Opéré localement par des partenaires syriens agréés.',
    },
    destinationsSection: {
      eyebrow: 'Destinations 2026',
      title: 'Des cours omeyyades aux citadelles de la Route de la Soie.',
      subtitle: 'Six régions incontournables avec durées idéales et estimations budgétaires.',
      exploreAll: 'Toutes les destinations',
      idealStay: 'Séjour idéal',
    },
    trustSection: {
      eyebrow: 'Comment fonctionne Qantoria',
      title: 'Information indépendante d’abord. Exécution locale vérifiée si besoin.',
      subtitle:
        'Nous séparons le conseil impartial de la logistique terrain pour vous garantir des recommandations honnêtes.',
      points: [
        {
          title: 'Outils 100 % indépendants',
          desc: 'Calculateurs gratuits de change, visa, SIM et budget mis à jour pour 2026.',
        },
        {
          title: 'Relais direct vers des partenaires agréés',
          desc: 'Votre fiche de voyage structurée est transmise directement à un opérateur syrien certifié.',
        },
        {
          title: 'Adapté à l’économie en espèces',
          desc: 'Budgets clairs en USD/EUR espèces et coordination simple par e-mail sans friction bancaire.',
        },
      ],
      cta: 'Créer ma fiche voyage',
    },
    footer: {
      about:
        'Plateforme indépendante d’intelligence de voyage en Syrie 2026 et circuits partenaires en 4 langues.',
      toolsCol: 'Outils 2026',
      exploreCol: 'Explorer la Syrie',
      contactCol: 'Contact Direct',
      independentNote: 'Plateforme éditoriale indépendante et mise en relation avec des partenaires agréés.',
      creditsLabel: 'Crédits photo (Wikimedia Commons CC)',
      rights: '© 2026 Qantoria. Tous droits réservés.',
    },
    common: {
      verifiedDec2026: 'Vérifié décembre 2026',
      requestQuote: 'Demander un devis partenaire',
      backToTools: 'Tous les outils 2026',
      backToPackages: 'Tous les circuits',
      copySummary: 'Copier le résumé',
      copied: 'Copié !',
      sendEmail: 'Envoyer au bureau partenaire',
      perPerson: 'par pers. (est.)',
      disclaimerTitle: 'Note de vérification terrain',
    },
  },
  de: {
    brandName: 'QANTORIA',
    brandTagline: 'Syrien-Reiseintelligenz & Kuratierte Partnerreisen',
    nav: {
      home: 'Start',
      tools: 'Tools 2026',
      packages: 'Reisen',
      destinations: 'Ziele',
      about: 'Über uns',
      contact: 'Kontakt',
      planCta: 'Reise planen',
    },
    hero: {
      badge: 'Stand Dezember 2026 · Unabhängiger Feldführer',
      title: 'Syrien 2026 sicher und faktenbasiert planen.',
      subtitle:
        'Live-Tools für die Neue Syrische Lira 2026, aktuelle Visa- & Grenzregeln, ehrlicher SIM-vs.-eSIM-Vergleich und kuratierte Reisen mit lizenzierten Partnern vor Ort.',
      ctaPrimary: '2026-Tools starten',
      ctaSecondary: 'Kuratierte Reisen ansehen',
      quickBarLabel: 'Sofort-Tools 2026',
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
      title: 'Vier unverzichtbare Werkzeuge für die Realität vor Ort.',
      subtitle:
        'Keine veralteten Blogs. Jeder Rechner spiegelt die Währungsreform 2026, Grenzzeiten und Bargeldregeln wider.',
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
          badge: 'Routen- & Budgetrechner',
          title: 'Syrien Routen- & Budgetplaner',
          desc: 'Wählen Sie Städte, Dauer und Komfortstufe für ein sofortiges USD- & Neue-SYP-Budget inkl. Partneranfrage.',
        },
      },
    },
    packagesSection: {
      eyebrow: 'Kuratierte Partnerreisen',
      title: 'Handverlesene Routen, durchgeführt von lizenzierten syrischen Agenturen.',
      subtitle:
        'Qantoria liefert die unabhängige Vorbereitung und verbindet Sie direkt mit geprüften Partnern in Damaskus und Aleppo.',
      viewAll: 'Alle Reisen ansehen',
      viewItinerary: 'Reiseverlauf ansehen',
      fromLabel: 'Ab ca.',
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
      title: 'Unabhängige Reiseintelligenz zuerst. Geprüfte Partner bei Bedarf.',
      subtitle:
        'Wir trennen neutrale Felddaten klar von der Durchführung vor Ort — für ehrliche Beratung ohne Verkaufsdruck.',
      points: [
        {
          title: '100 % unabhängige Feld-Tools',
          desc: 'Kostenlose Rechner für Währung, Visum, SIM und Route auf dem Stand Ende 2026.',
        },
        {
          title: 'Direkte Übergabe an lizenzierte Partner',
          desc: 'Ihr strukturiertes Reiseprofil geht direkt an geprüfte syrische Reiseveranstalter.',
        },
        {
          title: 'Für die Bargeld-Realität gebaut',
          desc: 'Klare USD/EUR-Bargeldplanung und direkte E-Mail-Abstimmung ohne Kartenhürden.',
        },
      ],
      cta: 'Reiseprofil erstellen',
    },
    footer: {
      about:
        'Unabhängige Syrien-Reiseplattform 2026 mit Live-Tools und kuratierten Partnerreisen in 4 Sprachen.',
      toolsCol: 'Tools 2026',
      exploreCol: 'Syrien entdecken',
      contactCol: 'Direktkontakt',
      independentNote: 'Unabhängige Informations- und Vermittlungsplattform. Grenzregeln vor Abreise stets gegenprüfen.',
      creditsLabel: 'Bildnachweise (Wikimedia Commons CC)',
      rights: '© 2026 Qantoria. Alle Rechte vorbehalten.',
    },
    common: {
      verifiedDec2026: 'Geprüft Dezember 2026',
      requestQuote: 'Partnerangebot anfragen',
      backToTools: 'Alle Tools 2026',
      backToPackages: 'Alle Reisen',
      copySummary: 'Zusammenfassung kopieren',
      copied: 'Kopiert!',
      sendEmail: 'An Partner-Desk senden',
      perPerson: 'pro Person (ca.)',
      disclaimerTitle: 'Hinweis zur Aktualität',
    },
  },
};

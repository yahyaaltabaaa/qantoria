import type { LocaleCode } from '../i18n/locales';

export type LText = Record<LocaleCode, string>;

export const SITE_EMAIL = 'info@qantoria.com';
export const SITE_URL = 'https://qantoria.com';
export const LAST_VERIFIED_DATE = '2026-12-10';

export const EXCHANGE_RATES_TO_NEW_SYP: Record<string, { rate: number; symbol: string; name: LText }> = {
  USD: {
    rate: 122,
    symbol: '$',
    name: { en: 'US Dollar', ar: 'الدولار الأمريكي', fr: 'Dollar américain', de: 'US-Dollar' },
  },
  EUR: {
    rate: 139,
    symbol: '€',
    name: { en: 'Euro', ar: 'اليورو', fr: 'Euro', de: 'Euro' },
  },
  GBP: {
    rate: 158,
    symbol: '£',
    name: { en: 'British Pound', ar: 'الجنيه الإسترليني', fr: 'Livre sterling', de: 'Britisches Pfund' },
  },
  SAR: {
    rate: 32.5,
    symbol: 'SAR',
    name: { en: 'Saudi Riyal', ar: 'الريال السعودي', fr: 'Riyal saoudien', de: 'Saudi-Riyal' },
  },
  AED: {
    rate: 33.2,
    symbol: 'AED',
    name: { en: 'UAE Dirham', ar: 'الدرهم الإماراتي', fr: 'Dirham des ÉAU', de: 'VAE-Dirham' },
  },
  TRY: {
    rate: 3.1,
    symbol: '₺',
    name: { en: 'Turkish Lira', ar: 'الليرة التركية', fr: 'Livre turque', de: 'Türkische Lira' },
  },
};

export interface Banknote2026 {
  value: number;
  oldEquivalent: number;
  accentFrom: string;
  accentTo: string;
  motif: LText;
  tip: LText;
}

export const NEW_BANKNOTES_2026: Banknote2026[] = [
  {
    value: 10,
    oldEquivalent: 1000,
    accentFrom: '#b84b68',
    accentTo: '#d97a92',
    motif: {
      en: 'Damask Rose & Butterfly',
      ar: 'الوردة الدمشقية والفراشة',
      fr: 'Rose de Damas & Papillon',
      de: 'Damaszener-Rose & Schmetterling',
    },
    tip: {
      en: 'Small change for tea, pastries, and short shared-taxi hops.',
      ar: 'فكة يومية للشاي والمعجنات والتنقلات القصيرة.',
      fr: 'Petite monnaie pour le thé, les pâtisseries et les trajets courts.',
      de: 'Kleingeld für Tee, Gebäck und kurze Fahrten.',
    },
  },
  {
    value: 25,
    oldEquivalent: 2500,
    accentFrom: '#5b3f78',
    accentTo: '#8465a6',
    motif: {
      en: 'Damask Mulberry Tree & Swallow',
      ar: 'شجرة التوت الشامي والسنونو',
      fr: 'Mûrier de Damas & Hirondelle',
      de: 'Damaszener Maulbeerbaum & Schwalbe',
    },
    tip: {
      en: 'Common for street food, coffee in Old Damascus, and bottled water.',
      ar: 'شائعة للمأكولات الشعبية والقهوة في دمشق القديمة.',
      fr: 'Courant pour la cuisine de rue et le café dans la vieille ville.',
      de: 'Häufig für Streetfood und Kaffee in der Altstadt.',
    },
  },
  {
    value: 50,
    oldEquivalent: 5000,
    accentFrom: '#c97625',
    accentTo: '#e7a44d',
    motif: {
      en: 'Citrus & Coastal Orchards',
      ar: 'الحمضيات وبساتين الساحل السوري',
      fr: 'Agrumes & Vergers côtiers',
      de: 'Zitrusfrüchte & Küstenhaine',
    },
    tip: {
      en: 'Handy for casual lunches, museum entries, and city taxis.',
      ar: 'مثالية لوجبات الغداء البسيطة وتذاكر المتاحف وسيارات الأجرة.',
      fr: 'Pratique pour les déjeuners, musées et taxis en ville.',
      de: 'Praktisch für Mittagessen, Museen und Stadttaxis.',
    },
  },
  {
    value: 100,
    oldEquivalent: 10000,
    accentFrom: '#1f7a68',
    accentTo: '#3ea48f',
    motif: {
      en: 'Cotton Flower & Reem Gazelle',
      ar: 'زهرة القطن وغزال الريم',
      fr: 'Fleur de coton & Gazelle Reem',
      de: 'Baumwollblüte & Reem-Gazelle',
    },
    tip: {
      en: 'Workhorse everyday bill (~$0.82 USD) for dining and souq shopping.',
      ar: 'الورقة الأكثر تداولاً يومياً (~0.82 دولار) للمطاعم والأسواق.',
      fr: 'Billet quotidien principal (~0,82 $ USD) pour restaurants et souks.',
      de: 'Alltagsschein (~0,82 USD) für Restaurants und Souks.',
    },
  },
  {
    value: 200,
    oldEquivalent: 20000,
    accentFrom: '#4d6f36',
    accentTo: '#7aa05b',
    motif: {
      en: 'Olive Tree & Arabian Horse',
      ar: 'شجرة الزيتون والحصان العربي',
      fr: 'Olivier & Cheval arabe',
      de: 'Olivenbaum & Araberpferd',
    },
    tip: {
      en: 'Ideal for boutique dinners, artisan crafts, and intercity tips.',
      ar: 'مناسبة لعشاء فاخر والهدايا التراثية وإكراميات السائقين.',
      fr: 'Idéal pour les dîners, l’artisanat et les pourboires.',
      de: 'Ideal für gehobene Abendessen und Kunsthandwerk.',
    },
  },
  {
    value: 500,
    oldEquivalent: 50000,
    accentFrom: '#0b5d6b',
    accentTo: '#14a3ae',
    motif: {
      en: 'House Sparrow & Wheat Ears',
      ar: 'العصفور الدوري وسنابل القمح',
      fr: 'Moineau & Épis de blé',
      de: 'Spatz & Weizenähren',
    },
    tip: {
      en: 'Highest denomination (~$4.10 USD) — replaces bulky old stacks.',
      ar: 'أعلى فئة نقدية (~4.10 دولار) — تنهي الحاجة لحمل رزم ضخمة.',
      fr: 'Plus grosse coupure (~4,10 $ USD) — remplace les liasses encombrantes.',
      de: 'Höchster Schein (~4,10 USD) — ersetzt dicke alte Geldbündel.',
    },
  },
];

export interface VisaRule {
  code: string;
  country: LText;
  status: 'visa_free' | 'voa' | 'prior_approval';
  feeUsd: number;
  note: LText;
}

export const VISA_RULES_2026: VisaRule[] = [
  {
    code: 'US',
    country: { en: 'United States', ar: 'الولايات المتحدة', fr: 'États-Unis', de: 'Vereinigte Staaten' },
    status: 'voa',
    feeUsd: 200,
    note: {
      en: 'Advance approval requirement dropped Nov 13, 2026. Visa on arrival paid in crisp USD cash.',
      ar: 'تم إلغاء شرط الموافقة المسبقة في 13 نوفمبر 2026. تأشيرة عند الوصول نقداً بالدولار.',
      fr: 'Approbation préalable levée le 13 nov. 2026. Visa à l’arrivée en espèces USD.',
      de: 'Vorabgenehmigung am 13. Nov. 2026 aufgehoben. Visum bei Ankunft bar in USD.',
    },
  },
  {
    code: 'GB',
    country: { en: 'United Kingdom', ar: 'المملكة المتحدة', fr: 'Royaume-Uni', de: 'Vereinigtes Königreich' },
    status: 'voa',
    feeUsd: 150,
    note: {
      en: 'Advance approval requirement dropped Nov 13, 2026. Visa on arrival in USD cash.',
      ar: 'تم إلغاء الموافقة المسبقة في 13 نوفمبر 2026. تأشيرة عند الوصول نقداً بالدولار.',
      fr: 'Approbation préalable levée le 13 nov. 2026. Visa à l’arrivée en USD.',
      de: 'Vorabgenehmigung am 13. Nov. 2026 aufgehoben. Visum bei Ankunft in USD.',
    },
  },
  {
    code: 'EU',
    country: { en: 'European Union (DE, FR, NL, ES, IT...)', ar: 'دول الاتحاد الأوروبي (ألمانيا، فرنسا، هولندا...)', fr: 'Union européenne (FR, DE, NL, ES, IT...)', de: 'Europäische Union (DE, FR, NL, ES, IT...)' },
    status: 'voa',
    feeUsd: 75,
    note: {
      en: 'Visa on arrival (~$75 USD cash) at Damascus Airport and major land borders.',
      ar: 'تأشيرة عند الوصول (~75 دولاراً نقداً) في مطار دمشق والمعابر البرية الرئيسية.',
      fr: 'Visa à l’arrivée (~75 $ USD en espèces) à l’aéroport de Damas et aux frontières.',
      de: 'Visum bei Ankunft (~75 USD bar) am Flughafen Damaskus und an Landesgrenzen.',
    },
  },
  {
    code: 'CH',
    country: { en: 'Switzerland & Norway', ar: 'سويسرا والنرويج', fr: 'Suisse & Norvège', de: 'Schweiz & Norwegen' },
    status: 'voa',
    feeUsd: 75,
    note: {
      en: 'Visa on arrival (~$75 USD cash). Passport valid 6+ months with return ticket.',
      ar: 'تأشيرة عند الوصول (~75 دولاراً نقداً) مع جواز صالح 6 أشهر وتذكرة عودة.',
      fr: 'Visa à l’arrivée (~75 $ USD en espèces). Passeport valide 6+ mois.',
      de: 'Visum bei Ankunft (~75 USD bar). Reisepass mind. 6 Monate gültig.',
    },
  },
  {
    code: 'CA',
    country: { en: 'Canada', ar: 'كندا', fr: 'Canada', de: 'Kanada' },
    status: 'voa',
    feeUsd: 100,
    note: {
      en: 'Visa on arrival ($100 USD cash only). Bring crisp, unmarked bills.',
      ar: 'تأشيرة عند الوصول (100 دولار نقداً فقط). أحضر أوراقاً نقدية جديدة وسليمة.',
      fr: 'Visa à l’arrivée (100 $ USD en espèces uniquement).',
      de: 'Visum bei Ankunft (100 USD ausschließlich bar).',
    },
  },
  {
    code: 'AU',
    country: { en: 'Australia & New Zealand', ar: 'أستراليا ونيوزيلندا', fr: 'Australie & Nouvelle-Zélande', de: 'Australien & Neuseeland' },
    status: 'voa',
    feeUsd: 150,
    note: {
      en: 'Visa on arrival ($150 USD cash). Return ticket & accommodation details advised.',
      ar: 'تأشيرة عند الوصول (150 دولاراً نقداً). يُنصح بإثبات الحجز وتذكرة العودة.',
      fr: 'Visa à l’arrivée (150 $ USD en espèces). Billet retour conseillé.',
      de: 'Visum bei Ankunft (150 USD bar). Rückflugticket empfohlen.',
    },
  },
  {
    code: 'JO',
    country: { en: 'Jordan, Lebanon & Malaysia', ar: 'الأردن، لبنان وماليزيا', fr: 'Jordanie, Liban & Malaisie', de: 'Jordanien, Libanon & Malaysia' },
    status: 'visa_free',
    feeUsd: 0,
    note: {
      en: 'Visa-free entry for tourism stays. Carry valid passport (6+ months).',
      ar: 'دخول بدون رسوم تأشيرة للسياحة. يُشترط جواز سفر صالح لأكثر من 6 أشهر.',
      fr: 'Entrée sans frais de visa pour le tourisme. Passeport valide 6+ mois.',
      de: 'Visumfreie Einreise für Touristen. Reisepass mind. 6 Monate gültig.',
    },
  },
  {
    code: 'GCC',
    country: { en: 'Saudi Arabia, UAE, Qatar, Kuwait, Oman, Bahrain', ar: 'السعودية، الإمارات، قطر، الكويت، عُمان، البحرين', fr: 'Pays du Golfe (Arabie saoudite, ÉAU, Qatar...)', de: 'Golfstaaten (Saudi-Arabien, VAE, Katar...)' },
    status: 'voa',
    feeUsd: 25,
    note: {
      en: 'Simplified visa on arrival (~$25 USD cash or reciprocal waiver depending on bilateral updates).',
      ar: 'تأشيرة ميسّرة عند الوصول (~25 دولاراً نقداً أو إعفاء حسب التحديثات الثنائية).',
      fr: 'Visa simplifié à l’arrivée (~25 $ USD en espèces).',
      de: 'Vereinfachtes Visum bei Ankunft (~25 USD bar).',
    },
  },
  {
    code: 'PRIOR',
    country: { en: 'China, India, Egypt, Sudan, Yemen, Iran', ar: 'الصين، الهند، مصر، السودان، اليمن، إيران', fr: 'Chine, Inde, Égypte, Soudan, Yémen, Iran', de: 'China, Indien, Ägypten, Sudan, Jemen, Iran' },
    status: 'prior_approval',
    feeUsd: 75,
    note: {
      en: 'Prior security/embassy approval required before travel. Coordinate via a licensed Syrian agency.',
      ar: 'تتطلب موافقة مسبقة قبل السفر عبر السفارة أو مكتب سياحي سوري مرخّص.',
      fr: 'Approbation préalable requise avant le départ via une agence syrienne agréée.',
      de: 'Vorabgenehmigung vor Abreise über eine lizenzierte syrische Agentur erforderlich.',
    },
  },
];

export interface BorderCrossing {
  id: string;
  name: LText;
  hours: LText;
  fromCity: LText;
  transferTime: LText;
  tip: LText;
}

export const BORDER_CROSSINGS_2026: BorderCrossing[] = [
  {
    id: 'dam',
    name: {
      en: 'Damascus International Airport (DAM)',
      ar: 'مطار دمشق الدولي (DAM)',
      fr: 'Aéroport international de Damas (DAM)',
      de: 'Internationaler Flughafen Damaskus (DAM)',
    },
    hours: { en: '24/7 Operations', ar: 'يعمل 24/7', fr: 'Ouvert 24h/24', de: 'Rund um die Uhr (24/7)' },
    fromCity: { en: '30 km to Old Damascus', ar: '30 كم إلى دمشق القديمة', fr: '30 km du Vieux Damas', de: '30 km bis Alt-Damaskus' },
    transferTime: { en: '35–45 mins', ar: '35–45 دقيقة', fr: '35–45 min', de: '35–45 Min.' },
    tip: {
      en: 'Carry exact USD cash for visa fee; buy a Syriatel/MTN SIM or exchange a starter $100 upon arrival.',
      ar: 'أحضر مبلغ التأشيرة نقداً بالدولار، ويمكنك صرف 100 دولار أولية أو شراء شريحة محلية فور الوصول.',
      fr: 'Ayez le montant exact en USD cash; achetez une SIM Syriatel/MTN à l’arrivée.',
      de: 'Halten Sie passendes USD-Bargeld für das Visum bereit; erste lokale SIM direkt nach Ankunft.',
    },
  },
  {
    id: 'masnaa',
    name: {
      en: 'Jdeidet Yabous / Al-Masnaa (Lebanon)',
      ar: 'معبر جديدة يابوس / المصنع (لبنان)',
      fr: 'Jdeidet Yabous / Al-Masnaa (Liban)',
      de: 'Jdeidet Yabous / Al-Masnaa (Libanon)',
    },
    hours: {
      en: '07:00 – 00:00 daily (Closed 00:01–07:00)',
      ar: 'يومياً 07:00 – 00:00 (مغلق 00:01 – 07:00)',
      fr: '07h00 – 00h00 tous les jours (fermé la nuit)',
      de: 'Täglich 07:00 – 00:00 (nachts geschlossen)',
    },
    fromCity: { en: 'Beirut Airport → Damascus', ar: 'مطار بيروت ← دمشق', fr: 'Aéroport de Beyrouth → Damas', de: 'Flughafen Beirut → Damaskus' },
    transferTime: { en: '2.5 – 3.5 hours total', ar: '2.5 – 3.5 ساعات إجمالاً', fr: '2h30 – 3h30 au total', de: '2,5 – 3,5 Std. gesamt' },
    tip: {
      en: 'Updated Dec 4, 2026: overnight closure is strictly enforced. Plan Beirut landings before 20:30.',
      ar: 'تحديث 4 ديسمبر 2026: الإغلاق الليلي صارم؛ احرص على الوصول قبل الساعة 20:30 من بيروت.',
      fr: 'Mise à jour 4 déc. 2026 : fermeture nocturne stricte. Prévoyez votre arrivée à Beyrouth avant 20h30.',
      de: 'Update 4. Dez. 2026: Strikte Nachtschließung. Landung in Beirut vor 20:30 Uhr planen.',
    },
  },
  {
    id: 'jaber',
    name: {
      en: 'Nassib / Jaber Border (Jordan)',
      ar: 'معبر نصيب / جابر (الأردن)',
      fr: 'Poste frontière Nassib / Jaber (Jordanie)',
      de: 'Grenzübergang Nassib / Jaber (Jordanien)',
    },
    hours: { en: '08:00 – 20:00 (verify seasonal hours)', ar: '08:00 – 20:00 (تأكد موسمياً)', fr: '08h00 – 20h00 (selon saison)', de: '08:00 – 20:00 (saisonal prüfen)' },
    fromCity: { en: 'Amman (AMM) → Damascus', ar: 'عمّان (AMM) ← دمشق', fr: 'Amman (AMM) → Damas', de: 'Amman (AMM) → Damaskus' },
    transferTime: { en: '3 – 4 hours total', ar: '3 – 4 ساعات إجمالاً', fr: '3h – 4h au total', de: '3 – 4 Std. gesamt' },
    tip: {
      en: 'Popular overland gateway from Amman (80 km to Jaber). Jordan departure tax (~10 JOD) applies.',
      ar: 'بوابة برية ممتازة من عمّان (80 كم إلى جابر). تُطبق ضريبة مغادرة أردنية (~10 دنانير).',
      fr: 'Porte terrestre prisée depuis Amman (80 km). Taxe de sortie jordanienne (~10 JOD).',
      de: 'Beliebter Landweg ab Amman (80 km). Jordanische Ausreisesteuer (~10 JOD) beachten.',
    },
  },
];

export interface SimProvider {
  id: string;
  name: string;
  worksInSyria: boolean;
  worksInTransit: boolean;
  type: 'local_sim' | 'syria_esim' | 'transit_esim';
  priceRangeUsd: string;
  dataEstimate: string;
  verdict: LText;
}

export const SIM_PROVIDERS_2026: SimProvider[] = [
  {
    id: 'syriatel-mtn',
    name: 'Syriatel / MTN Syria (Local SIM)',
    worksInSyria: true,
    worksInTransit: false,
    type: 'local_sim',
    priceRangeUsd: '$8 – $18',
    dataEstimate: '10 – 25 GB (4G/3G)',
    verdict: {
      en: 'Best overall value & coverage inside Syria. Requires passport registration at an official shop.',
      ar: 'أفضل قيمة وتغطية داخل سوريا. تتطلب تسجيل جواز السفر في فرع رسمي.',
      fr: 'Meilleur rapport qualité-prix en Syrie. Passeport requis en boutique officielle.',
      de: 'Bestes Preis-Leistungs-Verhältnis in Syrien. Reisepass im offiziellen Shop nötig.',
    },
  },
  {
    id: 'monty-esim',
    name: 'Monty eSIM (Syria Plan)',
    worksInSyria: true,
    worksInTransit: false,
    type: 'syria_esim',
    priceRangeUsd: '$33 – $66',
    dataEstimate: '5 – 10 GB',
    verdict: {
      en: 'Convenient instant landing data without visiting a shop, though significantly pricier per GB.',
      ar: 'خيار مريح للاتصال الفوري فور الهبوط دون زيارة فرع، لكنه أغلى بكثير لكل جيجابايت.',
      fr: 'Pratique dès l’atterrissage sans boutique, mais bien plus cher par Go.',
      de: 'Sofort online nach Landung ohne Shop-Besuch, aber deutlich teurer pro GB.',
    },
  },
  {
    id: 'roamify-esimx',
    name: 'Roamify / eSIMx (Niche Syria eSIM)',
    worksInSyria: true,
    worksInTransit: false,
    type: 'syria_esim',
    priceRangeUsd: '$24 – $55',
    dataEstimate: '3 – 10 GB',
    verdict: {
      en: 'Backup eSIM option for short business trips; always pre-install before crossing the border.',
      ar: 'خيار eSIM احتياطي للرحلات القصيرة؛ يجب تثبيتها قبل عبور الحدود.',
      fr: 'Option eSIM de secours pour courts séjours ; à installer avant la frontière.',
      de: 'Backup-eSIM für Kurztrips; unbedingt vor dem Grenzübertritt installieren.',
    },
  },
  {
    id: 'airalo-holafly',
    name: 'Airalo / Holafly / Nomad / Saily',
    worksInSyria: false,
    worksInTransit: true,
    type: 'transit_esim',
    priceRangeUsd: '$6 – $29',
    dataEstimate: 'Lebanon / Jordan Transit',
    verdict: {
      en: 'DOES NOT WORK inside Syria. Use exclusively for your Beirut (Lebanon) or Amman (Jordan) transit leg.',
      ar: 'لا تعمل داخل سوريا! استخدمها حصرياً لمحطة الترانزيت في بيروت (لبنان) أو عمّان (الأردن).',
      fr: 'NE FONCTIONNE PAS en Syrie. À utiliser uniquement pour le transit au Liban ou en Jordanie.',
      de: 'FUNKTIONIERT NICHT in Syrien. Nur für den Transit im Libanon oder in Jordanien nutzen.',
    },
  },
];

export interface DestinationItem {
  id: string;
  image: string;
  name: LText;
  region: LText;
  idealDays: number;
  dailyBaseUsd: number;
  summary: LText;
  highlights: LText;
}

export const DESTINATIONS_2026: DestinationItem[] = [
  {
    id: 'damascus',
    image: '/images/damascus-hero.webp',
    name: { en: 'Damascus', ar: 'دمشق', fr: 'Damas', de: 'Damaskus' },
    region: { en: 'Southern Levant', ar: 'قلب الشام', fr: 'Sud du Levant', de: 'Südlevante' },
    idealDays: 3,
    dailyBaseUsd: 115,
    summary: {
      en: 'The world’s oldest continuously inhabited capital: Umayyad Mosque mosaics, Al-Hamidiyah Souq, and courtyard boutique hotels.',
      ar: 'أقدم عاصمة مأهولة بالتاريخ: فسيفساء الجامع الأموي، سوق الحميدية، والفنادق التراثية الدمشقية.',
      fr: 'La plus ancienne capitale habitée au monde : mosquée des Omeyyades, souk Al-Hamidiyah et hôtels de charme.',
      de: 'Älteste dauerhaft bewohnte Hauptstadt: Umayyaden-Moschee, Al-Hamidiyah-Souk und Boutique-Riads.',
    },
    highlights: {
      en: 'Umayyad Mosque · Azem Palace · Bab Touma · Mount Qasioun',
      ar: 'الجامع الأموي · قصر العظم · باب توما · جبل قاسيون',
      fr: 'Mosquée des Omeyyades · Palais Azem · Bab Touma · Mont Qasioun',
      de: 'Umayyaden-Moschee · Azem-Palast · Bab Touma · Berg Qasioun',
    },
  },
  {
    id: 'aleppo',
    image: '/images/aleppo-citadel.webp',
    name: { en: 'Aleppo', ar: 'حلب', fr: 'Alep', de: 'Aleppo' },
    region: { en: 'Northern Syria', ar: 'شمال سوريا', fr: 'Nord de la Syrie', de: 'Nordsyrien' },
    idealDays: 2,
    dailyBaseUsd: 105,
    summary: {
      en: 'Monumental Citadel of Aleppo, Silk Road stone khans, legendary Levantine gastronomy, and traditional laurel soap workshops.',
      ar: 'قلعة حلب الشامخة، خانات طريق الحرير الحجرية، المطبخ الحلبي العريق، ومصابن الغار التراثية.',
      fr: 'Citadelle monumentale, khans de la Route de la Soie, gastronomie légendaire et savon d’Alep.',
      de: 'Monumentale Zitadelle, Karawansereien der Seidenstraße, berühmte Küche und Lorbeerseife.',
    },
    highlights: {
      en: 'Aleppo Citadel · Al-Jdeideh Quarter · Soap Khans · Covered Souqs',
      ar: 'قلعة حلب · حي الجديدة · خانات الصابون · الأسواق المسقوفة',
      fr: 'Citadelle d’Alep · Quartier Al-Jdeideh · Khans · Souks couverts',
      de: 'Zitadelle von Aleppo · Al-Jdeideh · Seifen-Khans · Überdachte Souks',
    },
  },
  {
    id: 'palmyra',
    image: '/images/palmyra.webp',
    name: { en: 'Palmyra (Tadmur)', ar: 'تدمر', fr: 'Palmyre', de: 'Palmyra' },
    region: { en: 'Syrian Desert Oasis', ar: 'بادية الشام', fr: 'Oasis du désert', de: 'Syrische Wüstenoase' },
    idealDays: 1,
    dailyBaseUsd: 135,
    summary: {
      en: 'Queen Zenobia’s desert oasis of golden colonnades, ancient palms, and dramatic desert sunset panoramas from Fakhr al-Din Castle.',
      ar: 'عروس الصحراء وواحة الملكة زنوبيا بأعمدتها الذهبية وبساتين النخيل وإطلالة قلعة فخر الدين.',
      fr: 'L’oasis de la reine Zénobie, ses colonnades dorées et le coucher de soleil depuis la citadelle.',
      de: 'Oase der Königin Zenobia mit goldenen Kolonnaden und Wüsten-Sonnenuntergang.',
    },
    highlights: {
      en: 'Great Colonnade · Roman Theatre · Fakhr al-Din Castle · Oasis Palms',
      ar: 'الشارع المستقيم · المسرح الروماني · قلعة فخر الدين · واحة النخيل',
      fr: 'Grande Colonnade · Théâtre romain · Citadelle · Palmeraie',
      de: 'Große Kolonnade · Römisches Theater · Burg · Palmenoase',
    },
  },
  {
    id: 'krak',
    image: '/images/krak-des-chevaliers.webp',
    name: { en: 'Krak des Chevaliers & Wadi al-Nasara', ar: 'قلعة الحصن ووادي النصارى', fr: 'Krak des Chevaliers & Wadi al-Nasara', de: 'Krak des Chevaliers & Wadi al-Nasara' },
    region: { en: 'Homs Highlands', ar: 'مرتفعات حمص', fr: 'Hauteurs de Homs', de: 'Hochland von Homs' },
    idealDays: 1,
    dailyBaseUsd: 100,
    summary: {
      en: 'The finest surviving medieval Crusader fortress in the world, perched above green valleys, pine hills, and stone villages.',
      ar: 'أعظم قلعة من العصور الوسطى في العالم، تتربع فوق وديان خضراء وتلال الصنوبر والقرى الحجرية.',
      fr: 'La plus belle forteresse médiévale au monde, surplombant des vallées verdoyantes.',
      de: 'Besterhaltene Kreuzritterburg der Welt über grünen Tälern und Steindörfern.',
    },
    highlights: {
      en: 'UNESCO Fortress · Knight Halls · St. George Monastery · Valley Views',
      ar: 'قلعة اليونسكو · قاعات الفرسان · دير مار جرجس · إطلالات الوادي',
      fr: 'Forteresse UNESCO · Salles des Chevaliers · Monastère Saint-Georges',
      de: 'UNESCO-Festung · Rittersäle · Kloster St. Georg · Talblick',
    },
  },
  {
    id: 'hama',
    image: '/images/hama-norias.webp',
    name: { en: 'Hama & Apamea', ar: 'حماة وأفاميا', fr: 'Hama & Apamée', de: 'Hama & Apameia' },
    region: { en: 'Orontes Valley', ar: 'وادي العاصي', fr: 'Vallée de l’Oronte', de: 'Orontes-Tal' },
    idealDays: 1,
    dailyBaseUsd: 95,
    summary: {
      en: 'Historic wooden Norias (waterwheels) turning along the Orontes River, paired with Apamea’s 2-kilometer Roman spiral colonnade.',
      ar: 'نواعير العاصي الخشبية التاريخية، وعلى مقربة منها شارع أفاميا الروماني بأعمدته الحلزونية الفريدة.',
      fr: 'Norias historiques sur l’Oronte et la colonnade torsadée d’Apamée longue de 2 km.',
      de: 'Historische Wasserräder (Norias) am Orontes und die 2 km lange Säulenstraße von Apameia.',
    },
    highlights: {
      en: 'Al-Muhammadiya Noria · Orontes Gardens · Apamea Colonnade',
      ar: 'ناعورة المحمدية · حدائق العاصي · أعمدة أفاميا الحلزونية',
      fr: 'Noria Al-Muhammadiya · Jardins de l’Oronte · Apamée',
      de: 'Al-Muhammadiya-Noria · Orontes-Gärten · Apameia',
    },
  },
  {
    id: 'latakia',
    image: '/images/bosra-theatre.webp',
    name: { en: 'Latakia & Ugarit Coast', ar: 'اللاذقية وأوغاريت الساحل', fr: 'Lattaquié & Côte d’Ougarit', de: 'Latakia & Ugarit-Küste' },
    region: { en: 'Mediterranean Coast', ar: 'الساحل المتوسطي', fr: 'Côte méditerranéenne', de: 'Mittelmeerküste' },
    idealDays: 2,
    dailyBaseUsd: 110,
    summary: {
      en: 'Ancient Ugarit (birthplace of the world’s first alphabet), Saladin’s mountain citadel, pine-forested mountains, and Mediterranean bays.',
      ar: 'أوغاريت موطن أول أبجدية في التاريخ، وقلعة صلاح الدين الجبلية وغابات الصنوبر وسواحل المتوسط.',
      fr: 'Ougarit (berceau du premier alphabet), citadelle de Saladin et criques méditerranéennes.',
      de: 'Ugarit (Wiege des ersten Alphabets), Saladin-Zitadelle und Mittelmeerbuchten.',
    },
    highlights: {
      en: 'Ugarit Ruins · Saladin Citadel · Kassab Pines · Coastal Seafood',
      ar: 'آثار أوغاريت · قلعة صلاح الدين · غابات كسب · مأكولات بحرية',
      fr: 'Ruines d’Ougarit · Citadelle de Saladin · Pinèdes de Kassab',
      de: 'Ugarit-Ruinen · Saladin-Burg · Kassab-Kiefernwälder',
    },
  },
];

export interface CuratedPackage {
  slug: string;
  days: number;
  fromPriceUsd: number;
  image: string;
  badge: LText;
  title: LText;
  subtitle: LText;
  route: LText;
  idealFor: LText;
  highlights: Record<LocaleCode, string[]>;
  itinerary: { day: number; title: LText; desc: LText }[];
  includes: Record<LocaleCode, string[]>;
}

export const CURATED_PACKAGES_2026: CuratedPackage[] = [
  {
    slug: 'damascus-heritage-4d',
    days: 4,
    fromPriceUsd: 590,
    image: '/images/damascus-hero.webp',
    badge: { en: 'Short Escape', ar: 'رحلة قصيرة', fr: 'Escapade', de: 'Kurztrip' },
    title: {
      en: 'Damascus Living Heritage & Maaloula',
      ar: 'دمشق التراث الحي ومعلولا',
      fr: 'Damas Héritage Vivant & Maaloula',
      de: 'Damaskus Lebendiges Erbe & Maaloula',
    },
    subtitle: {
      en: 'Boutique Old City riad stays, private historian walks, and Aramaic mountain villages.',
      ar: 'إقامة في فندق دمشقي تراثي، جولات مع مؤرخ خاص، وزيارة معلولا وصيدنايا.',
      fr: 'Nuits en riad de la vieille ville, visites avec historien privé et villages araméens.',
      de: 'Boutique-Riad in der Altstadt, privater Historiker und aramäische Bergdörfer.',
    },
    route: {
      en: 'Damascus · Maaloula · Bosra',
      ar: 'دمشق · معلولا · بصرى الشام',
      fr: 'Damas · Maaloula · Bosra',
      de: 'Damaskus · Maaloula · Bosra',
    },
    idealFor: {
      en: 'First-time visitors & weekend regional flyers',
      ar: 'الزوار لأول مرة ورحلات نهاية الأسبوع',
      fr: 'Première visite & courts séjours régionaux',
      de: 'Erstbesucher & Wochenend-Reisende',
    },
    highlights: {
      en: [
        '3 nights in a restored Old Damascus courtyard hotel',
        'Private architectural walk: Umayyad Mosque, Azem Palace & Straight Street',
        'Day trip to Aramaic-speaking Maaloula & Bosra Roman Amphitheatre',
        'Airport or Beirut/Amman border private transfer handled by licensed partner',
      ],
      ar: [
        '3 ليالٍ في فندق بيت دمشقي تراثي مرمم في قلب المدينة القديمة',
        'جولة معمارية خاصة: الجامع الأموي، قصر العظم، والشارع المستقيم',
        'رحلة يومية إلى معلولا (لغة آرامية) ومدرج بصرى الروماني',
        'استقبال وتوصيل خاص من مطار دمشق أو معبر لبنان/الأردن عبر شريك مرخّص',
      ],
      fr: [
        '3 nuits en hôtel-cour restauré dans le Vieux Damas',
        'Visite privée : Mosquée des Omeyyades, Palais Azem et Rue Droite',
        'Excursion à Maaloula (araméen) et au théâtre romain de Bosra',
        'Transfert privé depuis l’aéroport ou la frontière par partenaire agréé',
      ],
      de: [
        '3 Nächte im restaurierten Altstadt-Hofhotel in Damaskus',
        'Private Architektur-Tour: Umayyaden-Moschee, Azem-Palast & Gerade Straße',
        'Tagesausflug nach Maaloula und zum Römischen Theater von Bosra',
        'Privater Flughafen- oder Grenztransfer durch lizenzierten Partner',
      ],
    },
    itinerary: [
      {
        day: 1,
        title: { en: 'Arrival & Old Damascus Twilight', ar: 'الوصول وأمسية دمشق القديمة', fr: 'Arrivée & Crépuscule à Damas', de: 'Ankunft & Abend in Alt-Damaskus' },
        desc: {
          en: 'Seamless meet-and-greet at DAM Airport or Jdeidet Yabous border, hotel check-in, and welcome dinner in Bab Touma.',
          ar: 'استقبال مريح في مطار دمشق أو المعبر، استلام الغرفة في فندق تراثي، وعشاء ترحيبي في باب توما.',
          fr: 'Accueil fluide à l’aéroport ou à la frontière, installation en riad et dîner à Bab Touma.',
          de: 'Abholung am Flughafen oder an der Grenze, Check-in im Boutique-Hotel und Abendessen in Bab Touma.',
        },
      },
      {
        day: 2,
        title: { en: 'Umayyad Splendor & Artisan Souqs', ar: 'روائع الأموي والأسواق التراثية', fr: 'Splendeur Omeyyade & Souks', de: 'Umayyaden-Pracht & Souks' },
        desc: {
          en: 'Guided exploration of the Umayyad Mosque, Al-Hamidiyah Souq, Khan As’ad Pasha, and sunset panorama from Mount Qasioun.',
          ar: 'جولة مع مرشد في الجامع الأموي، سوق الحميدية، خان أسعد باشا، وإطلالة الغروب من قاسيون.',
          fr: 'Visite guidée de la Mosquée des Omeyyades, souk Al-Hamidiyah et panorama du Mont Qasioun.',
          de: 'Geführte Tour durch die Umayyaden-Moschee, Al-Hamidiyah-Souk und Sonnenuntergang am Qasioun.',
        },
      },
      {
        day: 3,
        title: { en: 'Maaloula Cliffs & Bosra Roman Theatre', ar: 'منحدرات معلولا ومدرج بصرى', fr: 'Falaises de Maaloula & Bosra', de: 'Felsen von Maaloula & Bosra' },
        desc: {
          en: 'Visit St. Sergius Monastery in Maaloula and the remarkably intact basalt Roman theatre of Bosra.',
          ar: 'زيارة دير مار سركيس في معلولا ثم الانطلاق إلى مدرج بصرى البازلتي المذهل.',
          fr: 'Visite du monastère Saint-Serge à Maaloula et du théâtre romain en basalte de Bosra.',
          de: 'Besuch des Klosters St. Sergius in Maaloula und des Basalt-Theaters von Bosra.',
        },
      },
      {
        day: 4,
        title: { en: 'Final Souq Coffee & Departure', ar: 'قهوة الصباح والمغادرة', fr: 'Café matinal & Départ', de: 'Morgenkaffee & Abreise' },
        desc: {
          en: 'Free morning for pistachio sweets and artisan gifts, followed by private departure transfer.',
          ar: 'صباح حر لشراء الحلويات الدمشقية والهدايا التراثية ثم التوصيل الخاص للمغادرة.',
          fr: 'Matinée libre pour les douceurs et l’artisanat, puis transfert privé retour.',
          de: 'Freier Vormittag für Süßigkeiten und Handwerk, danach privater Rücktransfer.',
        },
      },
    ],
    includes: {
      en: ['Licensed Syrian ground operator & English/Arabic/FR/DE guide', 'Boutique heritage hotels with breakfast', 'Private A/C vehicle & driver', 'All listed site entry fees'],
      ar: ['شريك سياحي سوري مرخّص ومرشد بلغة المسافر', 'إقامة في فنادق تراثية مع إفطار', 'سيارة خاصة حديثة ومكيفة مع سائق', 'تذاكر دخول المواقع الأثرية المدرجة'],
      fr: ['Opérateur syrien agréé et guide francophone', 'Hôtels de charme avec petit-déjeuner', 'Véhicule privé climatisé avec chauffeur', 'Entrées des sites incluses'],
      de: ['Lizenzierter syrischer Partner & Guide', 'Boutique-Hotels inkl. Frühstück', 'Privates klimatisiertes Fahrzeug mit Fahrer', 'Alle genannten Eintrittsgelder'],
    },
  },
  {
    slug: 'grand-levant-circuit-8d',
    days: 8,
    fromPriceUsd: 1290,
    image: '/images/aleppo-citadel.webp',
    badge: { en: 'Signature Circuit', ar: 'الرحلة الأشهر', fr: 'Circuit Signature', de: 'Signature-Route' },
    title: {
      en: 'Grand Syria: Damascus, Palmyra, Krak & Aleppo',
      ar: 'سوريا الكبرى: دمشق، تدمر، قلعة الحصن وحلب',
      fr: 'Grande Syrie : Damas, Palmyre, Krak & Alep',
      de: 'Große Syrien-Rundreise: Damaskus, Palmyra, Krak & Aleppo',
    },
    subtitle: {
      en: 'The definitive 8-day architectural & cultural crossing from the Umayyad capital to the Citadel of Aleppo.',
      ar: 'الرحلة الثقافية الشاملة لـ 8 أيام من عاصمة الأمويين والبادية إلى قلعة الحصن وحلب الشهباء.',
      fr: 'La traversée culturelle de référence en 8 jours, de Damas à la Citadelle d’Alep.',
      de: 'Die klassische 8-tägige Kulturreise von Damaskus über Palmyra bis zur Zitadelle von Aleppo.',
    },
    route: {
      en: 'Damascus · Palmyra · Krak des Chevaliers · Hama · Aleppo',
      ar: 'دمشق · تدمر · قلعة الحصن · حماة · حلب',
      fr: 'Damas · Palmyre · Krak des Chevaliers · Hama · Alep',
      de: 'Damaskus · Palmyra · Krak des Chevaliers · Hama · Aleppo',
    },
    idealFor: {
      en: 'Cultural travelers, photographers & history lovers',
      ar: 'عشاق التاريخ والثقافة والتصوير الفوتوغرافي',
      fr: 'Voyageurs culturels, photographes et passionnés d’histoire',
      de: 'Kulturreisende, Fotografen & Geschichtsliebhaber',
    },
    highlights: {
      en: [
        'Complete UNESCO highlights: Damascus, Palmyra, Krak des Chevaliers & Aleppo',
        'Orontes Norias in Hama & Roman spiral columns of Apamea',
        'Authentic Aleppian culinary evening & historic laurel soap workshop',
        'Zero logistics stress: all permits, checkpoints & routing coordinated locally',
      ],
      ar: [
        'أبرز مواقع اليونسكو: دمشق، تدمر، قلعة الحصن وحلب في مسار واحد سلس',
        'نواعير حماة على العاصي وأعمدة أفاميا الرومانية الحلزونية',
        'أمسية تذوق للمطبخ الحلبي العريق وزيارة مصبنة غار تاريخية',
        'تنسيق محلي كامل للتصاريح والمسارات والتنقلات دون أي عناء',
      ],
      fr: [
        'Tous les sites majeurs : Damas, Palmyre, Krak des Chevaliers et Alep',
        'Norias de Hama et colonnade romaine d’Apamée',
        'Soirée gastronomique alépine et atelier de savon d’Alep',
        'Logistique complète et autorisations gérées par notre partenaire local',
      ],
      de: [
        'Alle Highlights: Damaskus, Palmyra, Krak des Chevaliers & Aleppo',
        'Norias von Hama und römische Säulenstraße von Apameia',
        'Kulinarischer Abend in Aleppo & historische Lorbeerseifen-Manufaktur',
        'Komplette lokale Logistik, Permits und routinierte Fahrer',
      ],
    },
    itinerary: [
      { day: 1, title: { en: 'Damascus Arrival', ar: 'الوصول إلى دمشق', fr: 'Arrivée à Damas', de: 'Ankunft in Damaskus' }, desc: { en: 'Private transfer to Old Damascus boutique hotel and evening stroll.', ar: 'توصيل خاص إلى فندق دمشقي قديم وجولة مسائية هادئة.', fr: 'Transfert privé vers votre riad et première promenade.', de: 'Privater Transfer ins Altstadt-Hotel und erster Spaziergang.' } },
      { day: 2, title: { en: 'Old Damascus Deep Dive', ar: 'جولة دمشق القديمة الكاملة', fr: 'Cœur du Vieux Damas', de: 'Alt-Damaskus intensiv' }, desc: { en: 'Umayyad Mosque, Azem Palace, National Museum, and Al-Hamidiyah.', ar: 'الجامع الأموي، قصر العظم، المتحف الوطني، وسوق الحميدية.', fr: 'Mosquée des Omeyyades, Palais Azem, Musée national et souks.', de: 'Umayyaden-Moschee, Azem-Palast, Nationalmuseum und Souks.' } },
      { day: 3, title: { en: 'Palmyra Desert Oasis', ar: 'واحة تدمر الأثرية', fr: 'Oasis de Palmyre', de: 'Wüstenoase Palmyra' }, desc: { en: 'Drive across the Syrian steppe to Palmyra’s colonnades and sunset castle view.', ar: 'العبور نحو بادية الشام وزيارة أعمدة تدمر وقلعة فخر الدين عند الغروب.', fr: 'Route vers la steppe syrienne, colonnades et coucher de soleil.', de: 'Fahrt durch die Steppe zu den Kolonnaden und Burg-Sonnenuntergang.' } },
      { day: 4, title: { en: 'Krak des Chevaliers & Valley', ar: 'قلعة الحصن ووادي النصارى', fr: 'Krak des Chevaliers', de: 'Krak des Chevaliers' }, desc: { en: 'Explore the monumental medieval fortress and stay overlooking the valley.', ar: 'استكشاف قلعة الحصن المهيبة ومبيت بإطلالة ساحرة على الوادي.', fr: 'Exploration de la forteresse médiévale et nuit dans la vallée.', de: 'Erkundung der Kreuzritterburg und Übernachtung mit Talblick.' } },
      { day: 5, title: { en: 'Hama Norias & Apamea → Aleppo', ar: 'نواعير حماة وأفاميا ← حلب', fr: 'Hama & Apamée → Alep', de: 'Hama & Apameia → Aleppo' }, desc: { en: 'Wooden waterwheels on the Orontes, Apamea’s colonnade, then north to Aleppo.', ar: 'مشاهدة النواعير وأعمدة أفاميا ثم التوجه شمالاً إلى حلب.', fr: 'Norias sur l’Oronte, Apamée, puis arrivée à Alep.', de: 'Wasserräder von Hama, Apameia und Weiterfahrt nach Aleppo.' } },
      { day: 6, title: { en: 'Aleppo Citadel & Gastronomy', ar: 'قلعة حلب والمطبخ الحلبي', fr: 'Citadelle d’Alep & Gastronomie', de: 'Zitadelle & Küche Aleppos' }, desc: { en: 'Full day at Aleppo Citadel, Al-Jdeideh, soap khans, and cherry kebab dinner.', ar: 'يوم كامل في قلعة حلب وحي الجديدة وخانات الصابون وعشاء كباب بالكرز.', fr: 'Citadelle, quartier Al-Jdeideh, savonneries et dîner traditionnel.', de: 'Zitadelle, Al-Jdeideh, Seifenmanufaktur und traditionelles Abendessen.' } },
      { day: 7, title: { en: 'Maaloula & Return to Damascus', ar: 'معلولا والعودة إلى دمشق', fr: 'Maaloula & Retour à Damas', de: 'Maaloula & Rückkehr nach Damaskus' }, desc: { en: 'Scenic drive south via Maaloula’s cliffside monasteries back to Damascus.', ar: 'رحلة العودة جنوباً مروراً بمعلولا وأديرتها الجبلية إلى دمشق.', fr: 'Route panoramique vers le sud via Maaloula jusqu’à Damas.', de: 'Panoramafahrt über Maaloula zurück nach Damaskus.' } },
      { day: 8, title: { en: 'Departure Transfer', ar: 'المغادرة والتوديع', fr: 'Transfert Départ', de: 'Abreise-Transfer' }, desc: { en: 'Private transfer to Damascus Airport, Beirut border, or Amman border.', ar: 'توصيل خاص إلى مطار دمشق أو معبر بيروت أو عمّان.', fr: 'Transfert privé vers DAM, Beyrouth ou Amman.', de: 'Privater Transfer nach DAM, Beirut oder Amman.' } },
    ],
    includes: {
      en: ['7 nights handpicked 4★ & heritage boutique hotels', 'Private A/C vehicle, fuel & experienced driver', 'Licensed cultural guide throughout', 'All border/route coordination & entry tickets'],
      ar: ['7 ليالٍ في فنادق 4 نجوم وتراثية منتقاة', 'سيارة خاصة مكيفة مع سائق خبير والوقود', 'مرشد ثقافي مرخّص طوال الرحلة', 'تنسيق كامل للمسار وتذاكر الدخول'],
      fr: ['7 nuits en hôtels 4★ et riads de charme', 'Véhicule privé climatisé avec chauffeur', 'Guide culturel agréé tout au long du circuit', 'Coordination complète et billets d’entrée'],
      de: ['7 Nächte in ausgewählten 4★- & Boutique-Hotels', 'Privates Fahrzeug inkl. Fahrer & Kraftstoff', 'Lizenzierter Kulturguide während der gesamten Reise', 'Komplette Routenkoordination & Eintritte'],
    },
  },
  {
    slug: 'aleppo-citadel-gastronomy-5d',
    days: 5,
    fromPriceUsd: 780,
    image: '/images/aleppo-mosque.webp',
    badge: { en: 'Culinary & Craft', ar: 'طعام وحِرَف', fr: 'Gastronomie', de: 'Kulinarik' },
    title: {
      en: 'Aleppo, Hama & Silk Road Craftsmanship',
      ar: 'حلب وحماة وحِرَف طريق الحرير',
      fr: 'Alep, Hama & Savoir-Faire de la Soie',
      de: 'Aleppo, Hama & Seidenstraßen-Handwerk',
    },
    subtitle: {
      en: 'A slow-travel journey through Aleppo’s famed kitchens, spice alleys, laurel soap makers, and Orontes river valleys.',
      ar: 'رحلة سفر هادئ بين مطابخ حلب العريقة وأزقة التوابل ومصابن الغار ووادي العاصي.',
      fr: 'Un voyage lent entre cuisines d’Alep, savonneries de laurier et vallée de l’Oronte.',
      de: 'Slow-Travel durch Aleppos Küchen, Gewürzgassen, Seifenmanufakturen und das Orontes-Tal.',
    },
    route: {
      en: 'Damascus · Hama · Aleppo · Dead Cities',
      ar: 'دمشق · حماة · حلب · المدن المنسية',
      fr: 'Damas · Hama · Alep · Villes Mortes',
      de: 'Damaskus · Hama · Aleppo · Tote Städte',
    },
    idealFor: {
      en: 'Foodies, returning travelers & craft collectors',
      ar: 'عشاق المذاق والزوار العائدين ومحبي الحرف',
      fr: 'Gourmets, voyageurs curieux et amateurs d’artisanat',
      de: 'Genießer, Wiederholungsreisende & Handwerksliebhaber',
    },
    highlights: {
      en: [
        'Private Aleppian tasting menu & traditional pistachio sweet workshop',
        'Meet master laurel soap artisans in historic stone khans',
        'Explore Byzantine limestone basilicas of the Dead Cities',
        'Unhurried pace with 3 nights centered in Aleppo',
      ],
      ar: [
        'تجربة تذوق خاصة للمطبخ الحلبي وحلويات الفستق التراثية',
        'لقاء حرفيي صابون الغار الحلبي في الخانات الحجرية التاريخية',
        'استكشاف كنائس المدن المنسية البيزنطية الحجرية',
        'إيقاع هادئ مع 3 ليالٍ متواصلة في حلب',
      ],
      fr: [
        'Menu dégustation alépin privé et atelier de pâtisseries à la pistache',
        'Rencontre avec des maîtres savonniers dans les khans historiques',
        'Découverte des basiliques byzantines des Villes Mortes',
        'Rythme doux avec 3 nuits consécutives à Alep',
      ],
      de: [
        'Privates Aleppo-Verkostungsmenü & Pistazien-Süßwarenmanufaktur',
        'Begegnung mit Lorbeerseifen-Meistern in historischen Khans',
        'Byzantinische Basiliken der Toten Städte entdecken',
        'Entspanntes Tempo mit 3 Nächten in Aleppo',
      ],
    },
    itinerary: [
      { day: 1, title: { en: 'Damascus to Hama', ar: 'من دمشق إلى حماة', fr: 'De Damas à Hama', de: 'Von Damaskus nach Hama' }, desc: { en: 'Arrive and head north to Hama’s historic wooden Norias.', ar: 'الوصول والانطلاق شمالاً نحو نواعير حماة العريقة.', fr: 'Arrivée et route vers les norias historiques de Hama.', de: 'Ankunft und Fahrt zu den historischen Wasserrädern von Hama.' } },
      { day: 2, title: { en: 'Apamea & Aleppo Arrival', ar: 'أفاميا والوصول إلى حلب', fr: 'Apamée & Arrivée à Alep', de: 'Apameia & Ankunft in Aleppo' }, desc: { en: 'Morning walk along Apamea’s colonnade, arriving in Aleppo for dinner.', ar: 'جولة صباحية في أفاميا ثم الوصول إلى حلب لعشاء تراثي.', fr: 'Matinée à Apamée puis arrivée à Alep pour le dîner.', de: 'Vormittags in Apameia, abends Ankunft in Aleppo.' } },
      { day: 3, title: { en: 'Aleppo Citadel & Soap Khans', ar: 'قلعة حلب وخانات الصابون', fr: 'Citadelle & Savonneries', de: 'Zitadelle & Seifen-Khans' }, desc: { en: 'Explore the Citadel, restored souq passages, and laurel soap ateliers.', ar: 'زيارة القلعة والأسواق المرممة ومصابن الغار التقليدية.', fr: 'Citadelle, souks restaurés et ateliers de savon d’Alep.', de: 'Zitadelle, restaurierte Souks und Lorbeerseifen-Ateliers.' } },
      { day: 4, title: { en: 'Byzantine Dead Cities & Feast', ar: 'المدن المنسية ووليمة حلبية', fr: 'Villes Mortes & Festin', de: 'Tote Städte & Festmahl' }, desc: { en: 'Day excursion to St. Simeon region and farewell culinary tasting in Al-Jdeideh.', ar: 'رحلة إلى المدن المنسية تليها أمسية تذوق حلبية في حي الجديدة.', fr: 'Excursion aux Villes Mortes et festin dans le quartier Al-Jdeideh.', de: 'Ausflug in die Toten Städte und kulinarischer Abschluss in Al-Jdeideh.' } },
      { day: 5, title: { en: 'Return & Departure', ar: 'العودة والمغادرة', fr: 'Retour & Départ', de: 'Rückfahrt & Abreise' }, desc: { en: 'Private highway transfer back to Damascus Airport or border.', ar: 'توصيل خاص ومريح إلى مطار دمشق أو المعبر.', fr: 'Transfert privé retour vers l’aéroport ou la frontière.', de: 'Privater Rücktransfer zum Flughafen oder zur Grenze.' } },
    ],
    includes: {
      en: ['4 nights boutique stays with breakfast', 'Curated Aleppian culinary tasting', 'Private vehicle & licensed guide', 'All entrance fees'],
      ar: ['4 ليالٍ في فنادق منتقاة مع إفطار', 'أمسية تذوق حلبية مختارة', 'سيارة خاصة ومرشد مرخّص', 'جميع تذاكر الدخول'],
      fr: ['4 nuits en hôtels sélectionnés', 'Dégustation gastronomique alépine', 'Véhicule privé et guide agréé', 'Toutes les entrées'],
      de: ['4 Nächte in ausgewählten Hotels', 'Kuratiertes Aleppo-Tasting', 'Privates Fahrzeug & lizenzierter Guide', 'Alle Eintritte'],
    },
  },
  {
    slug: 'diaspora-family-custom-7d',
    days: 7,
    fromPriceUsd: 950,
    image: '/images/palmyra.webp',
    badge: { en: 'Diaspora & Family', ar: 'مغتربون وعائلات', fr: 'Famille & Diaspora', de: 'Familie & Diaspora' },
    title: {
      en: 'Flexible Family & Diaspora Homecoming',
      ar: 'رحلة العائلات والمغتربين المرنة',
      fr: 'Séjour Famille & Diaspora Sur-Mesure',
      de: 'Flexible Familien- & Diaspora-Reise',
    },
    subtitle: {
      en: 'Designed for Syrian diaspora families & friends: private modern van, flexible city visits, coast & mountain add-ons.',
      ar: 'مصممة للمغتربين والعائلات: فان حديث خاص، جدول مرن لزيارة الأهل والمدن والساحل والمصايف.',
      fr: 'Conçue pour les familles et la diaspora : van privé moderne, rythme libre, villes et côte.',
      de: 'Für Diaspora-Familien & Freunde: moderner Privat-Van, flexible Besuche, Küste & Berge.',
    },
    route: {
      en: 'Beirut/Amman/DAM · Damascus · Coast · Your Family Cities',
      ar: 'بيروت/عمّان/دمشق · الشام · الساحل · مدنكم المفضلة',
      fr: 'Beyrouth/Amman/DAM · Damas · Côte · Vos villes',
      de: 'Beirut/Amman/DAM · Damaskus · Küste · Ihre Wunschorte',
    },
    idealFor: {
      en: 'Syrian diaspora families (EU/US/GCC) & small groups',
      ar: 'عائلات المغتربين في أوروبا وأمريكا والخليج',
      fr: 'Familles de la diaspora (Europe, Amérique, Golfe)',
      de: 'Diaspora-Familien (EU/USA/Golf) & Kleingruppen',
    },
    highlights: {
      en: [
        'Door-to-door private VIP van pickup from Beirut, Amman, or Damascus Airport',
        'No rushed group schedules — blend family visits with coastal & heritage stays',
        'Pre-arranged local SIM guidance & 2026 New SYP cash planning',
        'Transparent per-group pricing with licensed Syrian transport partners',
      ],
      ar: [
        'توصيل خاص بفان VIP من مطار بيروت أو عمّان أو دمشق مباشرة',
        'حرية تامة دون جداول مزدحمة: اجمع بين زيارة الأهل والسياحة الساحلية والتراثية',
        'إرشاد كامل للشرائح المحلية والعملة السورية الجديدة 2026',
        'تسعير شفاف للمجموعة بالكامل عبر شركاء نقل وسياحة مرخّصين',
      ],
      fr: [
        'Prise en charge VIP en van privé depuis Beyrouth, Amman ou Damas',
        'Rythme libre combinant visites familiales, patrimoine et côte',
        'Assistance complète SIM locale et nouvelle livre syrienne 2026',
        'Tarification transparente par groupe avec partenaires agréés',
      ],
      de: [
        'Privater VIP-Van ab Beirut, Amman oder Flughafen Damaskus',
        'Kein Gruppendruck: Familienbesuche flexibel mit Kultur & Küste kombinieren',
        'Volle Unterstützung zu lokaler SIM & Neuer Syrischer Lira 2026',
        'Transparente Gruppenpreise über lizenzierte Partner',
      ],
    },
    itinerary: [
      { day: 1, title: { en: 'Border or Airport VIP Pickup', ar: 'استقبال VIP من المطار أو المعبر', fr: 'Accueil VIP Aéroport/Frontière', de: 'VIP-Abholung Flughafen/Grenze' }, desc: { en: 'Stress-free border assistance and comfortable van transfer to Damascus.', ar: 'مساعدة سلسة على المعبر وتوصيل مريح بفان حديث إلى دمشق.', fr: 'Passage frontalier fluide et transfert confortable vers Damas.', de: 'Entspannte Grenzabwicklung und komfortabler Transfer nach Damaskus.' } },
      { day: 2, title: { en: 'Damascus Heritage & Family Time', ar: 'جولة دمشق ووقت العائلة', fr: 'Damas & Temps en famille', de: 'Damaskus & Familienzeit' }, desc: { en: 'Optional half-day guided heritage walk with afternoon free for family.', ar: 'جولة تراثية اختيارية صباحاً وبقية اليوم حر للقاء الأهل والأحبة.', fr: 'Visite guidée optionnelle le matin et après-midi libre.', de: 'Optionale Führung am Vormittag, Nachmittag frei für Familie.' } },
      { day: 3, title: { en: 'Bloudan, Zabadani or Wadi al-Nasara', ar: 'بلودان أو وادي النصارى', fr: 'Bloudan ou Wadi al-Nasara', de: 'Bloudan oder Wadi al-Nasara' }, desc: { en: 'Cool mountain air, family lunch spots, and Krak des Chevaliers.', ar: 'أجواء المصايف الجبلية وغداء عائلي وزيارة قلعة الحصن.', fr: 'Air frais des montagnes, déjeuner convivial et Krak des Chevaliers.', de: 'Bergluft, Familien-Mittagessen und Krak des Chevaliers.' } },
      { day: 4, title: { en: 'Mediterranean Coast (Latakia / Kassab)', ar: 'الساحل السوري (اللاذقية / كسب)', fr: 'Côte méditerranéenne', de: 'Mittelmeerküste (Latakia / Kassab)' }, desc: { en: 'Two relaxed coastal days with pine forests, Ugarit, and seaside resorts.', ar: 'يومان مريحان بين غابات كسب وآثار أوغاريت والمنتجعات الساحلية.', fr: 'Deux jours détendus entre pinèdes, Ougarit et bord de mer.', de: 'Zwei entspannte Küstentage zwischen Kiefernwäldern und Ugarit.' } },
      { day: 5, title: { en: 'Coast & Saladin Citadel', ar: 'الساحل وقلعة صلاح الدين', fr: 'Côte & Citadelle de Saladin', de: 'Küste & Saladin-Zitadelle' }, desc: { en: 'Scenic mountain fortress visit and seafood dinner by the sea.', ar: 'زيارة قلعة صلاح الدين الجبلية وعشاء بحري على الساحل.', fr: 'Visite de la citadelle de Saladin et dîner de fruits de mer.', de: 'Besuch der Saladin-Burg und frisches Meeresfrüchte-Abendessen.' } },
      { day: 6, title: { en: 'Custom City Stop & Shopping', ar: 'محطة اختيارية وتسوق تراثي', fr: 'Étape libre & Shopping', de: 'Wunschstopp & Souvenirs' }, desc: { en: 'Tailored stop in Homs, Hama, or Damascus souqs for family gifts.', ar: 'توقف مرن في حمص أو حماة أو أسواق دمشق لشراء الهدايا.', fr: 'Arrêt sur-mesure à Homs, Hama ou dans les souks de Damas.', de: 'Individueller Stopp in Homs, Hama oder den Souks von Damaskus.' } },
      { day: 7, title: { en: 'Private Return Transfer', ar: 'التوصيل الخاص للمغادرة', fr: 'Transfert Retour Privé', de: 'Privater Rücktransfer' }, desc: { en: 'Timed departure transfer to airport or border crossing.', ar: 'توصيل منظم بدقة إلى المطار أو المعبر قبل موعد الرحلة.', fr: 'Transfert retour parfaitement synchronisé avec votre vol.', de: 'Pünktlicher Rücktransfer zum Flughafen oder Grenzübergang.' } },
    ],
    includes: {
      en: ['Private 7-seater A/C van & dedicated driver for 7 days', 'Flexible hotel selection (family-friendly rooms)', '24/7 local partner phone support', 'Airport/border transfers included'],
      ar: ['فان حديث مكيف (7 مقاعد) مع سائق مخصص لـ 7 أيام', 'خيارات فندقية مرنة ومناسبة للعائلات', 'دعم هاتفي محلي 24/7 من الشريك المرخّص', 'توصيل المطار أو المعبر مشمول بالكامل'],
      fr: ['Van privé climatisé 7 places avec chauffeur pendant 7 jours', 'Hôtels familiaux flexibles', 'Assistance locale 24h/24 par notre partenaire', 'Transferts aéroport/frontière inclus'],
      de: ['Privater 7-Sitzer-Van mit Fahrer für 7 Tage', 'Flexible familienfreundliche Hotels', '24/7 lokaler Partner-Support', 'Flughafen-/Grenztransfers inklusive'],
    },
  },
];

export const IMAGE_CREDITS = [
  {
    file: '/images/damascus-hero.webp',
    title: 'Umayyad Mosque Interior, Damascus',
    author: 'Jerzy Strzelecki',
    license: 'CC BY-SA 3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Umayyad_Mosque_-_interior(js).jpg',
  },
  {
    file: '/images/aleppo-citadel.webp',
    title: 'Citadel of Aleppo',
    author: 'Eusebius',
    license: 'CC BY-SA 3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Citadelle_d%27Alep.jpg',
  },
  {
    file: '/images/palmyra.webp',
    title: 'Palmyra Temple of Bel & Colonnade',
    author: 'Bernard Gagnon',
    license: 'CC BY-SA 3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Palmyra_03.jpg',
  },
  {
    file: '/images/aleppo-mosque.webp',
    title: 'Great Mosque of Aleppo Courtyard',
    author: 'Guillaume Piolle',
    license: 'CC BY 3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Mosqu%C3%A9e_des_Omeyyades_d%27Alep.jpg',
  },
  {
    file: '/images/krak-des-chevaliers.webp',
    title: 'Krak des Chevaliers Crusader Castle',
    author: 'Vyacheslav Argenberg',
    license: 'CC BY 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Krak_des_Chevaliers_Crusader_Castle,_Syria.jpg',
  },
  {
    file: '/images/hama-norias.webp',
    title: 'Norias of Hama on the Orontes',
    author: 'Vyacheslav Argenberg',
    license: 'CC BY 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Norias_of_Hama,_Syria.jpg',
  },
  {
    file: '/images/bosra-theatre.webp',
    title: 'Roman Theatre at Bosra',
    author: 'Dosseman',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Bosra_theatre_scaenae_frons_0591.jpg',
  },
];

export const EVERYDAY_PRICES_2026: { item: LText; newSypRange: string; usdRange: string }[] = [
  {
    item: { en: 'Arabic Coffee in Old Damascus', ar: 'قهوة عربية في دمشق القديمة', fr: 'Café arabe dans le Vieux Damas', de: 'Arabischer Kaffee in Alt-Damaskus' },
    newSypRange: '120 – 250 SYP',
    usdRange: '$1 – $2',
  },
  {
    item: { en: 'Street Shawarma or Falafel Wrap', ar: 'سندويش شاورما أو فلافل', fr: 'Shawarma ou falafel', de: 'Shawarma oder Falafel' },
    newSypRange: '250 – 500 SYP',
    usdRange: '$2 – $4',
  },
  {
    item: { en: 'Inner-City Taxi Ride', ar: 'مشوار تاكسي داخل المدينة', fr: 'Trajet en taxi urbain', de: 'Stadtfahrt mit dem Taxi' },
    newSypRange: '350 – 750 SYP',
    usdRange: '$3 – $6',
  },
  {
    item: { en: 'Sit-Down Courtyard Dinner (Mezze + Grill)', ar: 'عشاء مطعم تراثي (مقبلات ومشاوي)', fr: 'Dîner traditionnel (mezzés + grillades)', de: 'Traditionelles Abendessen (Mezze & Grill)' },
    newSypRange: '1,800 – 3,600 SYP',
    usdRange: '$15 – $30',
  },
  {
    item: { en: 'Boutique Old City Riad (Per Night)', ar: 'ليلة في فندق دمشقي تراثي (4 نجوم)', fr: 'Nuit en riad de charme (4★)', de: 'Boutique-Altstadthotel (pro Nacht)' },
    newSypRange: '9,700 – 19,500 SYP',
    usdRange: '$80 – $160',
  },
];

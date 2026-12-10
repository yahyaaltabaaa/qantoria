import type { LocaleCode } from '../i18n/locales';
import type { LText } from './syria-2026';

export interface StandaloneService {
  slug: string;
  image: string;
  fromUsd: number;
  unit: LText;
  title: LText;
  summary: LText;
  bullets: Record<LocaleCode, string[]>;
}

export const STANDALONE_SERVICES_2026: StandaloneService[] = [
  {
    slug: 'airport-border-transfers',
    image: '/images/damascus-hero.webp',
    fromUsd: 55,
    unit: { en: 'per vehicle', ar: 'للسيارة الخاصة', fr: 'par véhicule', de: 'pro Fahrzeug' },
    title: {
      en: 'Private Airport & Border Transfers (DAM / Beirut / Amman)',
      ar: 'الاستقبال والتوصيل الخاص من المطارات والمعابر (دمشق / بيروت / عمّان)',
      fr: 'Transferts Privés Aéroports & Frontières (DAM / Beyrouth / Amman)',
      de: 'Private Flughafen- & Grenztransfers (DAM / Beirut / Amman)',
    },
    summary: {
      en: 'Door-to-door A/C sedan or 7-seater VIP van with experienced drivers who know Masnaa (07:00–00:00) and Jaber border procedures.',
      ar: 'سيارة حديثة أو فان VIP (7 مقاعد) من الباب للباب مع سائقين خبراء بإجراءات مطار دمشق ومعبري المصنع وجابر.',
      fr: 'Berline climatisée ou van VIP 7 places porte-à-porte avec chauffeurs habitués aux frontières.',
      de: 'Klimatisierte Limousine oder 7-Sitzer-VIP-Van mit erfahrenen Grenzfahrern.',
    },
    bullets: {
      en: ['Damascus Airport (DAM) ↔ Old Damascus (~$55)', 'Beirut Airport (BEY) ↔ Damascus via Masnaa (~$160)', 'Amman (AMM) ↔ Damascus via Jaber (~$180)', 'Flight tracking & border-hour alignment'],
      ar: ['مطار دمشق ↔ دمشق القديمة (~55$)', 'مطار بيروت ↔ دمشق عبر المصنع (~160$)', 'مطار عمّان ↔ دمشق عبر جابر (~180$)', 'متابعة موعد الطائرة ومراعاة ساعات المعبر'],
      fr: ['Aéroport de Damas ↔ Vieux Damas (~55 $)', 'Beyrouth (BEY) ↔ Damas via Masnaa (~160 $)', 'Amman (AMM) ↔ Damas via Jaber (~180 $)', 'Suivi de vol et coordination frontière'],
      de: ['Flughafen Damaskus ↔ Altstadt (~55 USD)', 'Beirut (BEY) ↔ Damaskus via Masnaa (~160 USD)', 'Amman (AMM) ↔ Damaskus via Jaber (~180 USD)', 'Flugtracking & Grenzzeiten-Abstimmung'],
    },
  },
  {
    slug: 'private-tours',
    image: '/images/aleppo-citadel.webp',
    fromUsd: 95,
    unit: { en: 'per day', ar: 'لليوم', fr: 'par jour', de: 'pro Tag' },
    title: {
      en: 'Private Licensed Cultural Guides & Day Cars',
      ar: 'مرشدون ثقافيون مرخّصون وسيارات خاصة ليوم واحد',
      fr: 'Guides Culturels Agréés & Voitures Privées à la Journée',
      de: 'Lizenzierte Kulturguides & Tagesfahrzeuge',
    },
    summary: {
      en: 'Hire a vetted multilingual historian (EN / AR / FR / DE) or private A/C vehicle for standalone day trips to Maaloula, Bosra, Palmyra, or Krak des Chevaliers.',
      ar: 'احجز مرشداً تاريخياً مرخّصاً (عربي / إنجليزي / فرنسي / ألماني) أو سيارة خاصة لرحلات اليوم الواحد إلى معلولا وبصرى وتدمر وقلعة الحصن.',
      fr: 'Réservez un guide historien certifié ou un véhicule privé pour Maaloula, Bosra, Palmyre ou le Krak.',
      de: 'Buchen Sie lizenzierte Guides oder Privatfahrzeuge für Tagesausflüge nach Maaloula, Bosra, Palmyra oder Krak.',
    },
    bullets: {
      en: ['Half-day Old Damascus historian walk', 'Full-day Maaloula & Bosra Roman Theatre', 'Palmyra or Krak des Chevaliers private car + driver', 'Zero forced souvenir shop stops'],
      ar: ['جولة مشي نصف يوم في دمشق القديمة مع مؤرخ', 'رحلة يوم كامل إلى معلولا ومدرج بصرى', 'سيارة خاصة مع سائق إلى تدمر أو قلعة الحصن', 'بدون أي توقفات تسوق إجبارية'],
      fr: ['Balade historique dans le Vieux Damas', 'Journée complète Maaloula & Bosra', 'Voiture privée vers Palmyre ou Krak des Chevaliers', 'Aucun arrêt boutique imposé'],
      de: ['Historischer Rundgang durch Alt-Damaskus', 'Ganztagestour Maaloula & Bosra', 'Privatwagen nach Palmyra oder Krak des Chevaliers', 'Keine erzwungenen Souvenir-Stopps'],
    },
  },
  {
    slug: 'boutique-hotels',
    image: '/images/aleppo-mosque.webp',
    fromUsd: 85,
    unit: { en: 'per night (est.)', ar: 'لليلة (تقديري)', fr: 'par nuit (est.)', de: 'pro Nacht (ca.)' },
    title: {
      en: 'Curated Old City Boutique Riads & Heritage Hotels',
      ar: 'فنادق البيوت الدمشقية التراثية والبوتيك المختارة',
      fr: 'Riads de Charme & Hôtels Patrimoniaux',
      de: 'Ausgewählte Altstadt-Boutique-Riads & Heritage-Hotels',
    },
    summary: {
      en: 'Since Booking.com and Airbnb do not operate in Syria, our local partner desk secures verified Old Damascus and Aleppo courtyard hotels with pay-on-arrival flexibility.',
      ar: 'بما أن Booking.com وAirbnb لا تعملان في سوريا، يؤمّن لك مكتب الشركاء حجوزات مؤكدة في أرقى البيوت التراثية بدمشق وحلب مع مرونة الدفع عند الوصول.',
      fr: 'Booking.com et Airbnb n’opérant pas en Syrie, nos partenaires réservent vos riads vérifiés avec paiement flexible.',
      de: 'Da Booking.com und Airbnb in Syrien nicht verfügbar sind, sichern unsere Partner geprüfte Hofhotels mit flexibler Zahlung.',
    },
    bullets: {
      en: ['Verified Old Damascus courtyard riads (Bab Touma / Al-Qaymariya)', 'Reliable 24/7 backup power & Wi-Fi', 'Transparent USD cash rate confirmed in writing', 'Zero international credit card required'],
      ar: ['بيوت دمشقية مرمّمة وموثوقة في باب توما والقيمرية', 'كهرباء بديلة 24/7 وإنترنت مستقر', 'تسعير واضح ومكتوب بالدولار بدون رسوم خفية', 'لا حاجة لبطاقة ائتمان دولية للحجز'],
      fr: ['Riads vérifiés à Bab Touma et Al-Qaymariya', 'Électricité de secours 24h/24 et Wi-Fi', 'Tarif USD écrit et transparent', 'Aucune carte bancaire internationale requise'],
      de: ['Geprüfte Riads in Bab Touma & Al-Qaymariya', '24/7 Notstrom & stabiles WLAN', 'Schriftlich bestätigte USD-Preise', 'Keine Kreditkarte für Buchung nötig'],
    },
  },
  {
    slug: 'visa-assistance',
    image: '/images/bosra-theatre.webp',
    fromUsd: 60,
    unit: { en: 'coordination', ar: 'تنسيق كامل', fr: 'coordination', de: 'Koordination' },
    title: {
      en: 'Prior Visa Approval & Invitation Coordination',
      ar: 'المساعدة في الموافقات المسبقة ودعوات التأشيرة',
      fr: 'Assistance Approbation Préalable & Invitation Visa',
      de: 'Hilfe bei Visa-Vorabgenehmigung & Einladung',
    },
    summary: {
      en: 'For nationalities still requiring prior security clearance (e.g., China, India, Egypt, Sudan) or travelers wanting pre-verified hotel invitation letters.',
      ar: 'للجنسيات التي لا تزال تتطلب موافقة أمنية مسبقة أو للمسافرين الراغبين في كتاب دعوة فندقية رسمي وموثق قبل السفر.',
      fr: 'Pour les nationalités nécessitant une approbation préalable ou une lettre d’invitation officielle.',
      de: 'Für Staatsangehörigkeiten mit Vorabgenehmigungspflicht oder offizielle Hoteleinladungen.',
    },
    bullets: {
      en: ['Handled directly by Ministry-licensed Syrian agencies', 'Document pre-check to avoid border surprises', 'Clear timeline & fee transparency upfront', 'Paired seamlessly with airport pickup'],
      ar: ['تُعالج مباشرة عبر وكالات سياحية سورية مرخّصة', 'تدقيق مسبق للأوراق لتفادي أي مفاجآت على المعبر', 'شفافية كاملة في المدة والرسوم قبل البدء', 'يمكن دمجها مع خدمة الاستقبال من المطار'],
      fr: ['Traité directement par des agences syriennes agréées', 'Vérification préalable des documents', 'Délais et frais annoncés clairement', 'Combinable avec accueil aéroport'],
      de: ['Direkte Abwicklung über lizenzierte syrische Agenturen', 'Vorabprüfung aller Dokumente', 'Klare Fristen & transparente Kosten', 'Kombinierbar mit Flughafenabholung'],
    },
  },
];

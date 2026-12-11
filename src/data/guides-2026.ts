import type { LocaleCode } from '../i18n/locales';
import type { LText } from './syria-2026';

export interface GuideSection {
  heading: LText;
  body: LText;
}

export interface EditorialGuide {
  slug: string;
  image: string;
  readMins: number;
  updated: string;
  relatedToolHref: string;
  relatedToolLabel: LText;
  relatedLinks?: { href: string; label: LText }[];
  category: LText;
  title: LText;
  excerpt: LText;
  sections: GuideSection[];
  faqs: Record<LocaleCode, { q: string; a: string }[]>;
}

export const EDITORIAL_GUIDES_2026: EditorialGuide[] = [
  {
    slug: 'syria-new-currency-2026-guide',
    image: '/images/damascus-hero.webp',
    readMins: 5,
    updated: '2026-12-10',
    relatedToolHref: '/tools/currency/',
    relatedToolLabel: {
      en: 'Open Live 2026 SYP Converter',
      ar: 'افتح محوّل الليرة الجديدة 2026',
      fr: 'Ouvrir le convertisseur SYP 2026',
      de: 'Neuen SYP-Rechner 2026 öffnen',
    },
    category: { en: 'Money & Cash', ar: 'العملة والنقد', fr: 'Monnaie & Espèces', de: 'Geld & Bargeld' },
    title: {
      en: 'The Complete 2026 New Syrian Pound (SYP) Cash & Exchange Guide',
      ar: 'الدليل الشامل لليرة السورية الجديدة 2026 والصرافة والنقد',
      fr: 'Guide complet de la Nouvelle Livre Syrienne (SYP) 2026',
      de: 'Der komplette 2026-Guide zur Neuen Syrischen Lira (SYP)',
    },
    excerpt: {
      en: 'Everything travelers need to know after Syria removed two zeros on January 1, 2026: the 6 new banknotes, crisp USD blue-strip rules, and real street prices.',
      ar: 'كل ما يحتاجه المسافر بعد حذف صفرين في 1 يناير 2026: الفئات الـ 6 الجديدة، شروط أوراق الدولار الزرقاء، والأسعار اليومية الحقيقية في الشام وحلب.',
      fr: 'Tout savoir après la suppression de deux zéros le 1er janvier 2026 : les 6 nouveaux billets, règles USD et prix réels.',
      de: 'Alles zur Währungsreform vom 1. Januar 2026 (2 Nullen gestrichen): die 6 neuen Scheine, USD-Bargeldregeln und reale Preise.',
    },
    sections: [
      {
        heading: {
          en: '1. How the January 1, 2026 Redenomination Works',
          ar: '1. كيف يعمل تبديل العملة وإزالة الصفرين في 2026؟',
          fr: '1. Comment fonctionne la redénomination du 1er janvier 2026',
          de: '1. Wie die Währungsreform vom 1. Januar 2026 funktioniert',
        },
        body: {
          en: 'Under Decree No. 293, Syria launched the New Syrian Pound on January 1, 2026, converting 100 Old SYP into 1 New SYP. Dual circulation ended on July 30, 2026. Today, everyday transactions use six clean nature-themed banknotes (10, 25, 50, 100, 200, and 500 New SYP), eliminating the bulky cash bricks of previous years.',
          ar: 'بموجب المرسوم 293، أطلقت سوريا الليرة الجديدة في 1 يناير 2026 بحيث تعادل كل 100 ليرة قديمة ليرة واحدة جديدة. انتهت فترة التداول المزدوج في 30 يوليو 2026، وأصبحت التعاملات اليومية تعتمد على 6 أوراق نقدية جديدة ذات رموز طبيعية (10، 25، 50، 100، 200، و500 ليرة جديدة)، مما أنهى عناء حمل رزم النقود الضخمة.',
          fr: 'Depuis le 1er janvier 2026, 100 anciennes SYP valent 1 Nouvelle SYP. La double circulation s’est achevée le 30 juillet 2026 avec six nouveaux billets (10 à 500 SYP).',
          de: 'Seit dem 1. Januar 2026 entsprechen 100 alte SYP genau 1 Neuen SYP. Die Übergangsfrist endete am 30. Juli 2026; heute zirkulieren sechs neue Banknoten (10 bis 500 SYP).',
        },
      },
      {
        heading: {
          en: '2. Cash-Only Reality & The Crisp Blue-Strip USD Rule',
          ar: '2. واقع الاقتصاد النقدي وشرط الدولار الأزرق الجديد',
          fr: '2. Économie 100 % espèces et règle des billets USD neufs',
          de: '2. Reine Bargeldwirtschaft & die USD-Sicherheitsstreifen-Regel',
        },
        body: {
          en: 'International Visa, Mastercard, Apple Pay, and foreign ATM withdrawals remain unavailable across Syria. Bring your full trip budget in crisp, unmarked, 2013+ US Dollar bills (the blue security strip series) or clean Euros. Exchange in small $100–$200 batches at licensed exchange houses in Damascus or Aleppo.',
          ar: 'لا تزال بطاقات Visa وMastercard والصرافات الدولية غير عاملة داخل سوريا. لذلك أحضر كامل ميزانيتك نقداً بأوراق دولار أمريكي جديدة ونظيفة (الطبعة الزرقاء 2013 فما فوق دون أي كتابة أو تمزق) أو يورو نظيف، واصرف على دفعات صغيرة لدى شركات الصرافة المرخّصة.',
          fr: 'Les cartes internationales et DAB étrangers ne fonctionnent pas. Apportez des billets USD série 2013+ impeccables et changez par tranches de 100–200 $.',
          de: 'Internationale Karten und Geldautomaten funktionieren nicht. Bringen Sie druckfrische USD-Scheine (ab 2013 mit blauem Streifen) mit und tauschen Sie schrittweise.',
        },
      },
    ],
    faqs: {
      en: [
        { q: 'Do Visa or Mastercard work in Damascus in 2026?', a: 'No. International credit/debit cards and foreign ATMs do not work in Syria. Carry crisp USD or EUR cash for your entire stay.' },
        { q: 'What is 100 USD worth in 2026 New Syrian Pounds?', a: 'At the late-2026 reference rate (~122 New SYP per $1), $100 USD equals roughly 12,200 New SYP (about 24 notes of the 500 SYP bill).' },
        { q: 'Are old Syrian Pound notes still accepted?', a: 'Dual circulation closed on July 30, 2026. Only the six new 2026 banknotes (10 to 500 SYP) circulate for standard retail payments.' },
      ],
      ar: [
        { q: 'هل تعمل بطاقات Visa أو Mastercard في سوريا عام 2026؟', a: 'لا، البطاقات البنكية الدولية والصرافات الأجنبية لا تعمل داخل سوريا؛ يجب حمل ميزانية الرحلة نقداً بالدولار أو اليورو.' },
        { q: 'كم تساوي 100 دولار بالليرة السورية الجديدة 2026؟', a: 'بسعر مرجعي تقريبي 122 ليرة جديدة للدولار، تعادل 100 دولار نحو 12,200 ليرة سورية جديدة (حوالي 24 ورقة من فئة 500 ليرة).' },
        { q: 'هل لا تزال الأوراق النقدية القديمة مقبولة؟', a: 'انتهت مهلة التداول المزدوج في 30 يوليو 2026، وتُعتمد الآن الأوراق الست الجديدة فقط (من 10 إلى 500 ليرة جديدة).' },
      ],
      fr: [
        { q: 'Les cartes Visa ou Mastercard fonctionnent-elles en Syrie en 2026 ?', a: 'Non. Vous devez apporter la totalité de votre budget en espèces USD ou EUR.' },
        { q: 'Combien valent 100 $ en Nouvelles SYP 2026 ?', a: 'Environ 12 200 Nouvelles SYP au taux de référence (~122 SYP / 1 $), soit environ 24 billets de 500 SYP.' },
        { q: 'Les anciens billets sont-ils encore valides ?', a: 'La double circulation a pris fin le 30 juillet 2026 ; seuls les six nouveaux billets circulent.' },
      ],
      de: [
        { q: 'Funktionieren Visa oder Mastercard 2026 in Syrien?', a: 'Nein. Internationale Karten und Geldautomaten funktionieren nicht; bringen Sie ausreichend USD- oder EUR-Bargeld mit.' },
        { q: 'Wie viel sind 100 USD in Neuer Syrischer Lira 2026?', a: 'Beim Richtkurs von ca. 122 Neuen SYP entsprechen 100 USD rund 12.200 Neuen SYP (ca. 24 Scheine à 500 SYP).' },
        { q: 'Werden alte Banknoten noch angenommen?', a: 'Die Übergangsfrist endete am 30. Juli 2026; im Alltag gelten ausschließlich die sechs neuen 2026-Banknoten.' },
      ],
    },
  },
  {
    slug: 'syria-visa-border-crossing-2026',
    image: '/images/bosra-theatre.webp',
    readMins: 6,
    updated: '2026-12-10',
    relatedToolHref: '/tools/visa/',
    relatedToolLabel: {
      en: 'Check Your Nationality Visa Fee',
      ar: 'افحص رسوم التأشيرة حسب جنسيتك',
      fr: 'Vérifier votre tarif visa',
      de: 'Visagebühr nach Pass prüfen',
    },
    category: { en: 'Visas & Borders', ar: 'التأشيرات والمعابر', fr: 'Visas & Frontières', de: 'Visa & Grenzen' },
    title: {
      en: 'Syria Visa & Land Borders 2026: Damascus Airport, Beirut & Amman',
      ar: 'دليل تأشيرات ومعابر سوريا 2026: مطار دمشق، بيروت (المصنع) وعمّان (جابر)',
      fr: 'Visa Syrie & Frontières 2026 : Damas, Beyrouth & Amman',
      de: 'Syrien Visum & Grenzen 2026: Damaskus, Beirut & Amman',
    },
    excerpt: {
      en: 'Updated for the November 13, 2026 visa-on-arrival expansion and the December 4, 2026 Jdeidet Yabous / Masnaa 07:00–00:00 crossing schedule.',
      ar: 'محدّث بعد قرار 13 نوفمبر 2026 بتوسيع التأشيرة عند الوصول وتحديث ساعات معبر المصنع في 4 ديسمبر 2026 (07:00 – 00:00).',
      fr: 'Mis à jour avec l’extension du visa à l’arrivée (13 nov. 2026) et les horaires de Masnaa (4 déc. 2026).',
      de: 'Aktuell nach der Visum-bei-Ankunft-Erweiterung (13. Nov. 2026) und den neuen Masnaa-Grenzzeiten (4. Dez. 2026).',
    },
    sections: [
      {
        heading: {
          en: '1. November 13, 2026 Visa-on-Arrival Update',
          ar: '1. تحديث التأشيرة عند الوصول (13 نوفمبر 2026)',
          fr: '1. Mise à jour du 13 novembre 2026',
          de: '1. Update vom 13. November 2026',
        },
        body: {
          en: 'On November 13, 2026, Syria dropped the temporary advance-approval rule for US and UK citizens. Citizens of the EU (~$75), Canada ($100), UK/Australia/NZ ($150), and USA ($200) can obtain a visa on arrival paid in crisp USD cash. Jordanian, Lebanese, and Malaysian nationals enter visa-free. Nationalities including China, India, Egypt, Sudan, Yemen, and Iran still require prior approval.',
          ar: 'في 13 نوفمبر 2026 ألغت سوريا شرط الموافقة المسبقة المؤقت لمواطني الولايات المتحدة وبريطانيا. يحصل مواطنو الاتحاد الأوروبي (~75$)، كندا (100$)، بريطانيا وأستراليا (150$)، وأمريكا (200$) على التأشيرة عند الوصول نقداً بالدولار، بينما يدخل مواطنو الأردن ولبنان وماليزيا مجاناً. وتظل بعض الجنسيات (مثل الصين والهند ومصر والسودان واليمن وإيران) بحاجة لموافقة مسبقة.',
          fr: 'Depuis le 13 nov. 2026, l’approbation préalable est levée pour les citoyens US et UK. Le visa à l’arrivée se règle uniquement en USD espèces.',
          de: 'Am 13. Nov. 2026 wurde die Vorabgenehmigung für US- und UK-Bürger aufgehoben. Visa bei Ankunft werden ausschließlich bar in USD bezahlt.',
        },
      },
      {
        heading: {
          en: '2. Timing the Lebanon (Masnaa) & Jordan (Jaber) Crossings',
          ar: '2. توقيت العبور من لبنان (المصنع) والأردن (جابر)',
          fr: '2. Bien planifier Masnaa (Liban) et Jaber (Jordanie)',
          de: '2. Grenzzeiten Masnaa (Libanon) & Jaber (Jordanien)',
        },
        body: {
          en: 'Effective December 4, 2026, the Jdeidet Yabous / Al-Masnaa crossing operates strictly 07:00–00:00 daily and closes overnight. If flying into Beirut (BEY), schedule landings before 20:30 to clear Lebanese exit and Syrian entry comfortably. From Amman (AMM), the Jaber/Nassib crossing is 80 km north and takes 3–4 hours door-to-door to Damascus.',
          ar: 'اعتباراً من 4 ديسمبر 2026 يعمل معبر جديدة يابوس / المصنع يومياً من 07:00 صباحاً حتى منتصف الليل (00:00) ويُغلق ليلاً. إذا كنت قادماً عبر مطار بيروت فاحجز رحلة تصل قبل 20:30 مساءً. أما من مطار عمّان فيبعد معبر جابر 80 كم وتستغرق الرحلة إلى دمشق 3 إلى 4 ساعات.',
          fr: 'Depuis le 4 déc. 2026, Masnaa est ouvert de 07h00 à 00h00 et fermé la nuit. Prévoyez votre vol vers Beyrouth avant 20h30.',
          de: 'Seit dem 4. Dez. 2026 ist Masnaa täglich von 07:00–00:00 geöffnet (nachts geschlossen). Flüge nach Beirut sollten vor 20:30 Uhr landen.',
        },
      },
    ],
    faqs: {
      en: [
        { q: 'Can I cross from Beirut to Damascus at 2:00 AM?', a: 'No. Effective December 4, 2026, the Jdeidet Yabous / Al-Masnaa border is closed overnight from 00:01 to 07:00.' },
        { q: 'Can I enter Syria with an Israeli stamp in my passport?', a: 'No. Any Israeli stamp or land-border stamp from Egypt/Jordan crossings into Israel leads to immediate entry refusal.' },
        { q: 'Can I pay the visa fee by card?', a: 'No. Border immigration counters only accept crisp, unmarked US Dollar cash.' },
      ],
      ar: [
        { q: 'هل يمكن العبور من بيروت إلى دمشق الساعة 2 فجراً؟', a: 'لا، اعتباراً من 4 ديسمبر 2026 يُغلق معبر المصنع / جديدة يابوس ليلاً من 00:01 حتى 07:00 صباحاً.' },
        { q: 'هل يُسمح بالدخول بوجود ختم إسرائيلي على الجواز؟', a: 'لا، وجود أي ختم إسرائيلي أو ختم معبر بري حدودي معها يؤدي إلى رفض الدخول فوراً.' },
        { q: 'هل يمكن دفع رسوم التأشيرة بالبطاقة البنكية؟', a: 'لا، كاونترات الهجرة تقبل الدفع النقدي بالدولار الأمريكي الجديد فقط.' },
      ],
      fr: [
        { q: 'Peut-on passer de Beyrouth à Damas à 2h du matin ?', a: 'Non. Depuis le 4 déc. 2026, le poste de Masnaa ferme de 00h01 à 07h00.' },
        { q: 'Puis-je payer le visa par carte bancaire ?', a: 'Non, uniquement en espèces USD neuves.' },
        { q: 'Un tampon israélien pose-t-il problème ?', a: 'Oui, il entraîne un refus d’entrée immédiat.' },
      ],
      de: [
        { q: 'Kann man nachts um 2 Uhr von Beirut nach Damaskus fahren?', a: 'Nein. Seit dem 4. Dez. 2026 ist der Grenzübergang Masnaa von 00:01 bis 07:00 geschlossen.' },
        { q: 'Ist Kartenzahlung für das Visum möglich?', a: 'Nein, ausschließlich Barzahlung in druckfrischen USD-Scheinen.' },
        { q: 'Sind israelische Stempel im Pass erlaubt?', a: 'Nein, sie führen zur sofortigen Einreiseverweigerung.' },
      ],
    },
  },
  {
    slug: 'syria-internet-sim-esim-vpn-2026',
    image: '/images/aleppo-citadel.webp',
    readMins: 4,
    updated: '2026-12-10',
    relatedToolHref: '/tools/sim/',
    relatedToolLabel: {
      en: 'Compare SIM vs. eSIM Options',
      ar: 'قارن شرائح SIM و eSIM',
      fr: 'Comparer SIM & eSIM',
      de: 'SIM vs. eSIM vergleichen',
    },
    category: { en: 'Connectivity', ar: 'الإنترنت والاتصال', fr: 'Connectivité', de: 'Internet & SIM' },
    title: {
      en: 'Syria Internet, SIM Cards, eSIM & VPN Guide (2026 Field Test)',
      ar: 'دليل الإنترنت وشرائح SIM و eSIM والـ VPN في سوريا (تجربة 2026)',
      fr: 'Internet, Cartes SIM, eSIM & VPN en Syrie (Test 2026)',
      de: 'Internet, SIM-Karten, eSIM & VPN in Syrien (Praxistest 2026)',
    },
    excerpt: {
      en: 'Avoid wasting $30 on an eSIM that loses signal at the border. Learn the exact 2-step connectivity setup used by seasoned travelers and diaspora.',
      ar: 'لا تُهدر أموالك على eSIM تنقطع عند الحدود. تعرّف على الإعداد العملي من خطوتين الذي يضمن لك اتصالاً سريعاً من المطار حتى حلب والساحل.',
      fr: 'Évitez les eSIM inactives à la frontière : voici la configuration fiable en 2 étapes pour 2026.',
      de: 'Verschwenden Sie kein Geld für offline eSIMs: das zuverlässige 2-Schritte-Setup für 2026.',
    },
    sections: [
      {
        heading: {
          en: '1. Why Airalo, Holafly & Nomad Stop at the Border',
          ar: '1. لماذا تتوقف Airalo وHolafly عند الحدود؟',
          fr: '1. Pourquoi Airalo et Holafly s’arrêtent à la frontière',
          de: '1. Warum Airalo & Holafly an der Grenze ausfallen',
        },
        body: {
          en: 'Mainstream global eSIM marketplaces do not carry Syrian local carrier roaming agreements. They are genuinely useful for your Beirut or Amman airport arrival, Uber/taxi coordination, and border waiting time—just don’t expect them to connect once you enter Syria. Inside Syria, buy a local Syriatel or MTN physical SIM (~$8–$18) with your passport, or pre-load a niche Syria eSIM like Monty eSIM (~$33+) if you need instant landing data.',
          ar: 'متاجر eSIM العالمية الشهيرة لا تملك اتفاقيات تجوال فعالة داخل سوريا. هي ممتازة أثناء وجودك في مطار بيروت أو عمّان لطلب سيارة والتواصل حتى المعبر، لكنها تنقطع فور الدخول. داخل سوريا اشترِ شريحة محلية من Syriatel أو MTN بجواز سفرك (~8–18$)، أو ثبّت مسبقاً Monty eSIM (~33$+) إذا كنت بحاجة لإنترنت فوري لحظة الهبوط.',
          fr: 'Les grandes eSIM globales ne couvrent pas la Syrie : gardez-les pour le transit au Liban/Jordanie et achetez une SIM Syriatel ou MTN sur place.',
          de: 'Große globale eSIMs decken Syrien nicht ab: nutzen Sie sie nur im Transit und holen Sie sich vor Ort eine lokale Syriatel- oder MTN-SIM.',
        },
      },
      {
        heading: {
          en: '2. Pre-Install Your VPN Before Crossing',
          ar: '2. ثبّت تطبيق VPN قبل عبور الحدود',
          fr: '2. Installez votre VPN avant le passage',
          de: '2. VPN unbedingt vor der Einreise installieren',
        },
        body: {
          en: 'Download and test your VPN app before entering Syria. Several international banking apps, developer tools, and app-store updates still apply geographic restrictions to Syrian IP addresses.',
          ar: 'حمّل وجرّب تطبيق VPN موثوقاً قبل وصولك إلى سوريا، لأن عدداً من التطبيقات البنكية الدولية والخدمات السحابية لا يزال يفرض قيوداً جغرافية على عناوين IP السورية.',
          fr: 'Téléchargez et testez votre VPN avant d’entrer en Syrie pour accéder à vos applications bancaires et services cloud.',
          de: 'Laden und testen Sie Ihre VPN-App vor der Einreise, da viele Banking- und Cloud-Dienste syrische IPs blockieren.',
        },
      },
    ],
    faqs: {
      en: [
        { q: 'Does Airalo work in Syria in 2026?', a: 'No. Use Airalo only for your Lebanon or Jordan transit leg, then switch to Syriatel/MTN or Monty eSIM inside Syria.' },
        { q: 'Will my foreign smartphone be blocked by customs IMEI rules?', a: 'Short-term visitors staying under ~30 days can use local SIM cards without paying customs IMEI registration tax.' },
        { q: 'Is WhatsApp working in Syria?', a: 'Yes, WhatsApp messaging and calls are widely used across Syria; keep a VPN installed as backup for restricted apps.' },
      ],
      ar: [
        { q: 'هل تعمل شريحة Airalo داخل سوريا في 2026؟', a: 'لا، استخدمها فقط للترانزيت في لبنان أو الأردن، واعتمد داخل سوريا على Syriatel/MTN أو Monty eSIM.' },
        { q: 'هل يُحظر هاتفي الأجنبي بسبب جمركة IMEI؟', a: 'الزوار لفترات قصيرة (~30 يوماً) يمكنهم استخدام الشريحة المحلية دون دفع رسوم جمركة IMEI.' },
        { q: 'هل يعمل تطبيق واتساب في سوريا؟', a: 'نعم، واتساب هو وسيلة التواصل الأساسية في سوريا مع الفنادق والسائقين، مع إبقاء VPN احتياطياً للتطبيقات الأخرى.' },
      ],
      fr: [
        { q: 'Airalo fonctionne-t-il en Syrie en 2026 ?', a: 'Non. Utilisez Airalo uniquement pour le transit au Liban ou en Jordanie.' },
        { q: 'Mon téléphone étranger sera-t-il bloqué (IMEI) ?', a: 'Non pour les courts séjours touristiques (~30 jours).' },
        { q: 'WhatsApp fonctionne-t-il en Syrie ?', a: 'Oui, c’est le principal outil de communication sur place.' },
      ],
      de: [
        { q: 'Funktioniert Airalo 2026 in Syrien?', a: 'Nein. Nutzen Sie Airalo nur für den Transit im Libanon oder in Jordanien.' },
        { q: 'Wird mein Handy durch IMEI-Zoll gesperrt?', a: 'Bei Kurzaufenthalten (~30 Tage) laufen ausländische Smartphones ohne IMEI-Gebühr.' },
        { q: 'Funktioniert WhatsApp in Syrien?', a: 'Ja, WhatsApp ist das wichtigste Kommunikationsmittel vor Ort.' },
      ],
    },
  },
  {
    slug: 'first-time-syria-safety-etiquette-2026',
    image: '/images/krak-des-chevaliers.webp',
    readMins: 5,
    updated: '2026-12-10',
    relatedToolHref: '/tools/planner/',
    relatedToolLabel: {
      en: 'Plan Your 2026 Route & Budget',
      ar: 'خطط مسارك وميزانيتك 2026',
      fr: 'Planifier votre itinéraire 2026',
      de: '2026-Route & Budget planen',
    },
    category: { en: 'Field Etiquette', ar: 'إرشادات السفر', fr: 'Conseils Terrain', de: 'Praxis & Kultur' },
    title: {
      en: 'Visiting Syria in 2026: Practical Etiquette, Pacing & Licensed Partners',
      ar: 'زيارة سوريا لأول مرة في 2026: الإتيكيت، وتخطيط المسار، واختيار الشريك المرخّص',
      fr: 'Visiter la Syrie en 2026 : Usages, Rythme & Partenaires Agréés',
      de: 'Syrien 2026 für Erstbesucher: Kultur, Tempo & lizenzierte Partner',
    },
    excerpt: {
      en: 'Balanced, zero-hype preparation for international travelers and returning diaspora: what to pack, dress norms in Old Damascus, photography respect, and why licensed ground operators matter.',
      ar: 'إرشادات متزنة وعملية للمسافرين الدوليين والمغتربين العائدين: ماذا تحزم، آداب زيارة المعالم والتصوير، ولماذا يصنع الشريك المحلي المرخّص الفارق.',
      fr: 'Conseils pragmatiques pour voyageurs internationaux et diaspora : valise, respect culturel et logistique locale.',
      de: 'Pragmatische Vorbereitung für Erstbesucher und Diaspora: Packliste, Etikette und lokale Logistik.',
    },
    sections: [
      {
        heading: {
          en: '1. Hospitality, Dress Code & Photography Respect',
          ar: '1. كرم الضيافة، اللباس المناسب، وآداب التصوير',
          fr: '1. Hospitalité, tenue vestimentaire et photographie',
          de: '1. Gastfreundschaft, Kleidung & Fotografieren',
        },
        body: {
          en: 'Syrian hospitality in Damascus, Aleppo, and coastal towns is famously warm. Smart-casual modest attire works everywhere; women only need a headscarf when entering active mosques like the Umayyad Mosque (cloaks are provided at the entrance). Always ask before photographing shopkeepers or families, and avoid photographing checkpoints or security buildings.',
          ar: 'تشتهر دمشق وحلب والمدن السورية بكرم الضيافة الاستثنائي. الملابس الأنيقة المحتشمة مناسبة في كل مكان، ويُطلب غطاء الرأس للنساء فقط عند دخول المساجد كالجامع الأموي (تتوفر عباءات عند المدخل). استأذن دائماً قبل تصوير الأشخاص أو الحرفيين، وتجنّب تصوير الحواجز والمباني الأمنية.',
          fr: 'L’accueil syrien est légendaire. Une tenue décontractée et respectueuse convient partout ; demandez toujours avant de photographier les habitants.',
          de: 'Die syrische Gastfreundschaft ist legendär. Gepflegte, respektvolle Kleidung passt überall; fragen Sie vor Porträtfotos stets kurz um Erlaubnis.',
        },
      },
      {
        heading: {
          en: '2. Solo Exploration vs. Licensed Local Partner Execution',
          ar: '2. السفر المستقل مقابل التنفيذ عبر شريك محلي مرخّص',
          fr: '2. Voyage indépendant vs opérateur local agréé',
          de: '2. Individuell reisen vs. lizenzierter Partner vor Ort',
        },
        body: {
          en: 'Old Damascus and central Aleppo are easy to wander on foot. However, for multi-city routes linking Palmyra, Krak des Chevaliers, Hama, and Aleppo—or for border pickups from Beirut and Amman—booking a vetted licensed Syrian operator saves hours of logistics, ensures reliable A/C vehicles, and provides real-time local road updates.',
          ar: 'التجول مشياً في دمشق القديمة ووسط حلب سهل وممتع جداً. لكن للرحلات بين عدة مدن (تدمر، قلعة الحصن، حماة، وحلب) أو للاستقبال من معابر بيروت وعمّان، يوفّر لك التنسيق مع مكتب سياحي سوري مرخّص ساعات طويلة من الترتيب ويضمن سيارة حديثة وسائقاً خبيراً بظروف الطرق.',
          fr: 'Le Vieux Damas se découvre facilement à pied, mais un opérateur agréé reste précieux pour relier Palmyre, le Krak et Alep en toute sérénité.',
          de: 'Alt-Damaskus lässt sich wunderbar zu Fuß erkunden; für Mehrstädte-Routen (Palmyra, Krak, Aleppo) spart ein lizenzierter Partner enorm viel Zeit.',
        },
      },
    ],
    faqs: {
      en: [
        { q: 'What is the best season to visit Syria?', a: 'Spring (March–May) and Autumn (September–November) offer ideal 20–26°C temperatures across Damascus, Palmyra, and Aleppo.' },
        { q: 'Is English widely understood?', a: 'English is spoken by licensed guides, boutique hotel staff, and younger locals in Damascus and Aleppo; Arabic phrases are warmly appreciated.' },
        { q: 'How many days do I need for Damascus and Aleppo?', a: 'Allow at least 6–8 days to experience Damascus, Palmyra, Krak des Chevaliers, Hama, and Aleppo without rushing.' },
      ],
      ar: [
        { q: 'ما أفضل موسم لزيارة سوريا؟', a: 'الربيع (مارس–مايو) والخريف (سبتمبر–نوفمبر) هما الأفضل بطقس معتدل بين 20 و26 درجة مئوية في دمشق وتدمر وحلب.' },
        { q: 'هل يكفي أسبوع واحد لزيارة دمشق وحلب وتدمر؟', a: 'نعم، مدة 6 إلى 8 أيام مثالية لتغطية دمشق وتدمر وقلعة الحصن وحماة وحلب بإيقاع مريح.' },
        { q: 'كيف أحجز شريكاً محلياً موثوقاً عبر قنتوريا؟', a: 'استخدم مخطط المسار والميزانية لإرسال ملخص رحلتك إلى مكتب الشركاء (info@qantoria.com) وسنربطك مباشرة بمكتب مرخّص.' },
      ],
      fr: [
        { q: 'Quelle est la meilleure saison pour visiter la Syrie ?', a: 'Le printemps (mars–mai) et l’automne (septembre–novembre) offrent un climat idéal.' },
        { q: 'Combien de jours faut-il pour Damas et Alep ?', a: 'Comptez 6 à 8 jours pour inclure Damas, Palmyre, le Krak des Chevaliers, Hama et Alep.' },
        { q: 'Comment contacter un partenaire local fiable ?', a: 'Envoyez votre fiche via le planificateur Qantoria vers info@qantoria.com.' },
      ],
      de: [
        { q: 'Wann ist die beste Reisezeit für Syrien?', a: 'Frühling (März–Mai) und Herbst (September–November) bieten angenehme 20–26 °C.' },
        { q: 'Wie viele Tage braucht man für Damaskus und Aleppo?', a: 'Planen Sie 6–8 Tage für Damaskus, Palmyra, Krak des Chevaliers, Hama und Aleppo ein.' },
        { q: 'Wie finde ich einen seriösen lokalen Partner?', a: 'Senden Sie Ihr Profil über den Qantoria-Planer an info@qantoria.com für eine direkte Vermittlung.' },
      ],
    },
  },
  {
    slug: 'boutique-hotels-old-damascus-2026',
    image: '/images/damascus-hero.webp',
    readMins: 7,
    updated: '2026-12-10',
    relatedToolHref: '/tools/planner/',
    relatedToolLabel: {
      en: 'Add a boutique stay to your route', ar: 'أضف إقامة بوتيك إلى مسارك', fr: 'Ajouter un séjour boutique à votre itinéraire', de: 'Boutique-Aufenthalt zur Route hinzufügen',
    },
    category: { en: 'Boutique Stays', ar: 'إقامة بوتيك', fr: 'Hôtels de charme', de: 'Boutique-Hotels' },
    title: {
      en: 'Boutique Hotels & Courtyard Stays in Old Damascus (2026 Guide)',
      ar: 'فنادق البوتيك والإقامة في البيوت الدمشقية القديمة 2026',
      fr: 'Hôtels boutique et maisons à cour dans le vieux Damas (guide 2026)',
      de: 'Boutique-Hotels und Hofhäuser in Alt-Damaskus (Guide 2026)',
    },
    excerpt: {
      en: 'A practical guide to Old Damascus neighborhoods, courtyard-house etiquette, realistic 2026 price tiers, and verified booking tips.',
      ar: 'دليل عملي لأحياء دمشق القديمة وآداب البيت الدمشقي وفئات الأسعار الواقعية لعام 2026 ونصائح الحجز الموثوقة.',
      fr: 'Guide pratique des quartiers de Damas, de l’étiquette des maisons à cour, des prix 2026 réalistes et des conseils de réservation.',
      de: 'Praxisguide zu Alt-Damaskus, Hofhaus-Etikette, realistischen 2026-Preisen und sicheren Buchungstipps.',
    },
    sections: [
      { heading: { en: '1. Where to stay in Old Damascus', ar: '1. أين تقيم في دمشق القديمة؟', fr: '1. Où dormir dans le vieux Damas ?', de: '1. Wo in Alt-Damaskus wohnen?' }, body: {
        en: 'The best base is usually inside or just beyond Bab Touma, Bab Sharqi, and Straight Street. These areas put the Umayyad Mosque, souqs, cafés, and walking lanes within reach, while quieter side streets offer better sleep. Confirm gate-closing plans and late-arrival access before booking.',
        ar: 'القاعدة الأنسب عادةً داخل أو قرب باب توما وباب شرقي وطريق مستقيم. تتيح هذه المناطق الوصول مشياً إلى الجامع الأموي والأسواق والمقاهي، بينما توفر الأزقة الجانبية هدوءاً أكبر. أكّد قبل الحجز ساعات غلق الأبواب وطريقة الوصول المتأخرة.',
        fr: 'Installez-vous près de Bab Touma, Bab Sharqi ou la rue Droite. Vous serez à pied des souks, du temple d’Alep et des cafés, avec des ruelles plus calmes pour dormir. Vérifiez les horaires d’accès nocturne.',
        de: 'Am besten übernachten Sie nahe Bab Touma, Bab Sharqi oder der Geraden Straße. Von dort sind Umayyaden-Moschee, Souqs und Cafés gut zu Fuß erreichbar. Prüfen Sie vorab Nachtzugang und Torzeiten.',
      } },
      { heading: { en: '2. Courtyard-house etiquette', ar: '2. آداب الإقامة في البيت الدمشقي', fr: '2. Étiquette des maisons à cour', de: '2. Etikette im Hofhaus' }, body: {
        en: 'Traditional houses are typically family-run and sensitive to noise. Remove shoes if asked, keep voices low after late dinner, dress modestly in shared courtyards, and ask before photographing residents or private family areas. Roof terraces and courtyards may close during rain or restoration work.',
        ar: 'البيوت التقليدية تديرها عائلات وقد تكون حساسة للضوضاء. اخلع الحذاء عند الطلب، وخفف صوتك بعد العشاء، والبس لباساً محتشماً في الساحات المشتركة، واستأذن قبل تصوير السكان أو المناطق العائلية الخاصة.',
        fr: 'Ces maisons familiales exigent une tenue discrète et peu de bruit après le dîner. Respectez les zones privées et demandez l’autorisation avant les photos. Les terrasses peuvent fermer pendant travaux ou pluie.',
        de: 'Hofhäuser werden oft familiengeführt. Halten Sie nach dem Abendessen die Lautstärke niedrig, kleiden Sie sich in Innenhöfen zurückhaltend und fragen Sie vor Fotos privater Bereiche. Dachterrassen können bei Regen oder Arbeiten schließen.',
      } },
      { heading: { en: '3. Realistic 2026 price tiers', ar: '3. فئات الأسعار الواقعية في 2026', fr: '3. Tranches de prix réalistes 2026', de: '3. Realistische Preisklassen 2026' }, body: {
        en: 'Budget courtyard guesthouses: roughly $35–65 per room/night. Boutique restored riads: $90–180. Small heritage suites with private driver or included meals: $220–400+. Always confirm whether VAT, meals, air-conditioning, and airport transfers are included, and pay only in the currency stated by the property.',
        ar: 'بيوت الضيافة الاقتصادية: نحو 35–65 دولاراً للغرفة ليلاً. البيوت البوتيك المرممة: 90–180 دولاراً. الأجنحة التراثية الصغيرة مع سائق خاص أو وجبات مشمولة: 220–400 دولاراً فأكثر. أكّد ما يشمل السعر ودفعه بالعملة الموضحة.',
        fr: 'Maisons courtoises économiques : 35–65 $/nuit. Riads restaurés : 90–180 $. Suites patrimoniales avec chauffeur ou repas : 220–400 $+. Confirmez taxes, climatisation, petits-déjeuners et paiement dans la devise annoncée.',
        de: 'Budget-Hofhäuser: etwa 35–65 USD/Nacht. Restaurierte Boutique-Riads: 90–180 USD. Kleine Heritage-Suiten mit Fahrer oder Mahlzeiten: 220–400+ USD. Prüfen Sie Steuern, Klima, Frühstück und akzeptierte Währung.',
      } },
    ],
    faqs: {
      en: [{ q: 'Is Old Damascus walkable?', a: 'Yes. Most hotels are on walkable pedestrian streets, but carry luggage by pre-arranged taxi or porter because narrow lanes may not allow vehicle access.' }, { q: 'How far is the Umayyad Mosque?', a: 'Most central Old Damascus boutique stays are within 5–15 minutes on foot, depending on gates and lane access.' }],
      ar: [{ q: 'هل التجول في دمشق القديمة ممكناً مشياً؟', a: 'نعم، لكن الأمتعة تصل إلى الفندق غالباً عبر سيارة محلية وناقل بسبب ضيق الأزقة.' }, { q: 'ما قرب البيوت من الجامع الأموي؟', a: 'معظم البيوت المركزية تبعد 5–15 دقائق مشياً حسب موقعها والأبواب.' }],
      fr: [{ q: 'Peut-on visiter le vieux Damas à pied ?', a: 'Oui, mais les bagages arrivent souvent en taxi ou avec porteur car certaines ruelles sont sans accès automobile.' }, { q: 'À quelle distance se trouve la mosquée des Omeyyades ?', a: 'La plupart des riads centraux se trouvent à 5–15 minutes à pied.' }],
      de: [{ q: 'Ist Alt-Damaskus fußläufig?', a: 'Ja, Gepäck wird wegen enger Gassen oft per Taxi oder Träger bis zum Hotel gebracht.' }, { q: 'Wie weit ist die Umayyaden-Moschee?', a: 'Zentrale Hofhäuser liegen je nach Tor etwa 5–15 Gehminuten entfernt.' }],
    },
  },
  {
    slug: 'daily-costs-cash-money-syria-2026',
    image: '/images/damascus-hero.webp',
    readMins: 8,
    updated: '2026-12-10',
    relatedToolHref: '/tools/currency/',
    relatedToolLabel: { en: 'Open the live SYP converter', ar: 'افتح محوّل الليرة الحي', fr: 'Ouvrir le convertisseur SYP', de: 'Live-SYP-Rechner öffnen' },
    category: { en: 'Money & Cash', ar: 'المال والنقد', fr: 'Budget & espèces', de: 'Budget & Bargeld' },
    title: {
      en: 'Daily Travel Costs, Cash & Money Handling in Syria (2026)',
      ar: 'تكاليف السفر اليومية وإدارة النقد والمال في سوريا 2026',
      fr: 'Budget quotidien, espèces et argent en Syrie (2026)',
      de: 'Tageskosten, Bargeld und Geldhandling in Syrien (2026)',
    },
    excerpt: {
      en: 'Realistic daily budgets, USD/EUR preparation, New Syrian Pound handling, and the safest way to exchange and carry cash in 2026.',
      ar: 'ميزانيات يومية واقعية وتجهيز الدولار واليورو والتعامل بالليرة السورية الجديدة وأمان الصرف وحمل النقد في 2026.',
      fr: 'Budgets quotidiens réalistes, préparation USD/EUR, nouvelle livre syrienne et conseils sûrs pour changer et transporter des espèces.',
      de: 'Realistische Tagessätze, USD-/EUR-Vorbereitung, Neue Syrische Lira und sichere Bargeldpraxis für 2026.',
    },
    sections: [
      { heading: { en: '1. Realistic 2026 daily budgets', ar: '1. الميزانيات اليومية الواقعية 2026', fr: '1. Budgets quotidiens réalistes 2026', de: '1. Realistische Tagsetats 2026' }, body: {
        en: 'A lean solo traveler using simple hotels and local meals may spend $55–85/day. A comfortable boutique-couple budget is $150–260/day including private transfers. Private guides, domestic flights if available, and peak-season heritage hotels can push a day above $350. Carry the total trip budget in divisible envelopes.',
        ar: 'قد ينفق المسافر الفردي بأماكن إقامة بسيطة ومطاعم محلية 55–85 دولاراً يومياً. والميزانية المريحة لزوجين في فنادق بوتيك وتنقلات خاصة نحو 150–260 دولاراً. المرشد الخاص والفنادق التراثية قد ترفع اليوم فوق 350 دولاراً.',
        fr: 'Budget solo économique : 55–85 $/jour. Couple confortable en boutique avec transferts : 150–260 $. Guide privé ou hôtel patrimonial haut de gamme : plus de 350 $/jour.',
        de: 'Sparer-Reisende: 55–85 USD/Tag. Komfortables Paar in Boutique-Hotels mit Transfer: 150–260 USD/Tag. Privater Guide oder Luxus-Heritage-Hotel: 350+ USD/Tag.',
      } },
      { heading: { en: '2. Prepare crisp USD or clean EUR', ar: '2. جهّز دولاراً نظيفاً أو يورو نظيفاً', fr: '2. Préparez des USD neufs ou EUR propres', de: '2. Neuartige USD oder saubere EUR vorbereiten' }, body: {
        en: 'Bring unmarked 2013+ US Dollar bills, preferably $50 and $100 denominations, or clean EUR. Avoid pen marks, tears, tape, and old-series notes. Split cash between your hotel safe and two hidden-on-body positions. Exchange only in reputable licensed exchange houses and record the rate and name shown on the receipt.',
        ar: 'أحضر أوراق دولار أمريكية نظيفة من طبعات 2013 وما فوق، ويفضل فئات 50 و100، أو يورو نظيفاً. تجنب الكتابة والتمزقات والشريط والطبعات القديمة. وزّع النقد بين خزنة الفندق وموضعين آمنين على الشخص.',
        fr: 'Apportez des billets USD non écrits de série 2013+, surtout 50 $ et 100 $, ou des EUR propres. Évitez les marques, déchirures et anciennes séries. Changez chez une maison agréée et conservez le reçu.',
        de: 'Bringen Sie saubere USD ab 2013, besonders 50- und 100-Dollar-Scheine, oder EUR mit. Keine Notizen, Risse oder alte Serien. Tauschen Sie nur bei anerkannten Wechselstellen und bewahren Sie den Beleg auf.',
      } },
      { heading: { en: '3. Using New SYP for small payments', ar: '3. استخدام الليرة السورية الجديدة للمدفوعات الصغيرة', fr: '3. Payer en Nouvelle SYP', de: '3. Mit Neuer SYP zahlen' }, body: {
        en: 'The 2026 New Syrian Pound uses six banknotes from 10 to 500 SYP. Agree on the final price before taking a taxi or buying in a souq, count change in front of the seller, and keep $1 bills or low SYP denominations for tips and short rides. Verify exchange calculators before relying on mental conversion.',
        ar: 'تستخدم الليرة السورية الجديدة ست فئات من 10 إلى 500 ليرة. اتفق على السعر قبل الركوب أو الشراء، واحسب الباقي أمام البائع، واحفظ فئات صغيرة للإكراميات والتنقلات القصيرة. راجع حاسبة التحويل قبل الاعتماد على الحساب الذهني.',
        fr: 'La Nouvelle SYP compte six coupures de 10 à 500. Fixez le tarif avant le taxi ou l’achat, comptez la monnaie devant le vendeur et gardez les petites coupures pour les pourboires.',
        de: 'Die Neue SYP hat sechs Scheine von 10 bis 500. Vereinbaren Sie den Preis vorab, zählen Sie Wechselgeld sichtbar und bewahren Sie kleine Scheine für Trinkgeld und kurze Fahrten auf.',
      } },
    ],
    faqs: {
      en: [{ q: 'Do cards work in Syria?', a: 'For most travelers, no reliable Visa/Mastercard or foreign ATM access is available. Plan for cash-only stays.' }, { q: 'How should I carry 2026 cash?', a: 'Use divided, concealed positions, a hotel safe, and exchange smaller batches rather than carrying an exposed entire budget.' }],
      ar: [{ q: 'هل تعمل البطاقات في سوريا؟', a: 'معظم المسافرين يعتمدون على النقد؛ بطاقات الفيزا وماستر كارد والصرافات الأجنبية غير موثوقة.' }, { q: 'كيف أحمل النقد؟', a: 'قسّم المبلغ، احتفظ بجزء في الخزنة وآخر على شخصك، ولا تظهر الميزانية كاملة.' }],
      fr: [{ q: 'Les cartes fonctionnent-elles ?', a: 'Non, comptez sur des espèces. Visa, Mastercard et DAB étrangers restent peu fiables.' }, { q: 'Comment transporter les billets ?', a: 'Divisez la somme, utilisez un coffre-fort et ne changez pas toute la réserve dans un lieu visible.' }],
      de: [{ q: 'Funktionieren Karten?', a: 'Für die meisten Reisenden sind Visa, Mastercard und Fremd-Geldautomaten nicht verlässlich. Rechnen Sie mit Bargeld.' }, { q: 'Wie Bargeld transportieren?', a: 'Aufteilen, Teil in den Hotelsafe, kein offenes Zeigen großer Bündel.' }],
    },
  },
  {
    slug: 'crossing-by-car-jordan-lebanon-syria-2026',
    image: '/images/bosra-theatre.webp',
    readMins: 9,
    updated: '2026-12-10',
    relatedToolHref: '/tools/visa/',
    relatedToolLabel: { en: 'Check border and visa guidance', ar: 'تحقق من دليل المعابر والتأشيرة', fr: 'Consulter visa et frontières', de: 'Visa- und Grenzleitfaden öffnen' },
    relatedLinks: [{
      href: '/services/airport-border-transfers/',
      label: { en: 'Private border transfer', ar: 'النقل الخاص عبر المعبر', fr: 'Transfert privé frontière', de: 'Privater Grenztransfer' },
    }],
    category: { en: 'Crossing Borders', ar: 'عبور الحدود', fr: 'Frontalier', de: 'Grenzübergänge' },
    title: {
      en: 'Crossing from Jordan (Jaber) or Lebanon (Masnaa) to Syria by Car (2026)',
      ar: 'عبور الأردن (جابر) أو لبنان (المصنع) إلى سوريا بالسيارة 2026',
      fr: 'Passer de Jordanie (Jaber) ou du Liban (Masnaa) en Syrie en voiture (2026)',
      de: 'Mit dem Auto von Jordanien (Jaber) oder Libanon (Masnaa) nach Syrien (2026)',
    },
    excerpt: {
      en: 'A step-by-step 2026 arrival flow for Jaber and Masnaa, including documents, customs, queue timing, and private transfer planning.',
      ar: 'مسار وصول عملي خطوة بخطوة لعام 2026 عبر جابر والمصنع، يشمل الوثائق والجمارك وأوقات الانتظار وخطة النقل الخاص.',
      fr: 'Circuit d’arrivée 2026 étape par étape via Jaber ou Masnaa : documents, douane, files d’attente et transfert privé.',
      de: 'Praktischer 2026-Ankunftsablauf über Jaber oder Masnaa mit Dokumenten, Zoll, Wartezeiten und privatem Transfer.',
    },
    sections: [
      { heading: { en: '1. Jaber border from Jordan', ar: '1. معبر جابر من الأردن', fr: '1. Frontière Jaber depuis la Jordanie', de: '1. Jaber-Grenze aus Jordanien' }, body: {
        en: 'Start from Amman early and carry passport, visa or approval documents, insurance where applicable, and printed hotel address. Allow roughly 3–6 hours door-to-door in normal periods, longer on holidays or security inspections. A private car should agree on exit-fee, waiting, and Syrian transfer cost before departure.',
        ar: 'انطلق مبكراً من عمّان واحمل الجواز والتأشيرة أو الموافقة المسبقة والتأمين إن تطلب وتفاصيل الفندق. خصص 3–6 ساعات في الظروف العادية، ومزيداً في الأعياد أو التفتيش. اتفق مسبقاً على رسوم الخروج والانتظار وتكلفة السيارة السورية.',
        fr: 'Partir tôt d’Amman avec passeport, visa/autorisation, assurance et adresse hôtel. Comptez 3–6 heures par beau trafic et davantage les jours de fête. Fixez frais de sortie, attente et prix du véhicule syrien à l’avance.',
        de: 'Fahren Sie früh in Amman ab und nehmen Sie Pass, Visum/Freigabe, ggf. Versicherung und Hoteladresse mit. Planen Sie 3–6 Stunden und mehr an Feiertagen oder bei Kontrollen. Klären Sie Ausreisekosten, Wartezeit und syrischen Fahrzeugpreis vorher.',
      } },
      { heading: { en: '2. Masnaa border from Lebanon', ar: '2. معبر المصنع من لبنان', fr: '2. Frontière Masnaa depuis le Liban', de: '2. Masnaa-Grenze aus dem Libanon' }, body: {
        en: 'From Beirut, most travelers should leave by 06:00–07:00. The normal border window is 07:00–00:00, but holiday delays and aircraft or road issues can change the final arrival. Keep medicines, water, phone charge, and printed onward address in a small day bag that stays with you.',
        ar: 'من بيروت ينصح الانطلاق بين 06:00 و07:00. ساعات المعبر المعتادة 07:00–00:00، لكن الأعياد والطرقات قد تزيد التأخير. احتفظ بالأدوية والماء والشاحن وعنوان الوجهة في حقيبة صغيرة تبقى معك.',
        fr: 'Depuis Beyrouth, partez vers 06–07 h. L’ouverture habituelle va de 07 h à 00 h, avec retards possibles les jours chargés. Gardez médicaments, eau, batterie et adresse dans un sac de jour.',
        de: 'Von Beirut fahren Sie idealerweise 6–7 Uhr morgens ab. Masnaa ist gewöhnlich 7–24 Uhr geöffnet, Feiertage können Verzögerungen verursachen. Medikamente, Wasser, Ladegerät und Adresse im Handgepäck behalten.',
      } },
      { heading: { en: '3. Crossing flow and private transfer', ar: '3. خطوات العبور وخدمة النقل الخاص', fr: '3. Déroulé du passage et transfert privé', de: '3. Ablauf und privater Transfer' }, body: {
        en: 'The practical flow is: queue, passport control, customs declaration, luggage/vehicle inspection if selected, then meet your licensed Syrian vehicle. Pre-book a licensed airport-border transfer when possible. Never accept a last-minute “driver helper” who cannot show a clear registration or exact all-in quote.',
        ar: 'المسار العملي: الطابور، تفتيش الجواز، بيان الجمارك، تفتيش الأمتعة والسيارة إن اختير، ثم لقاء السيارة السورية المرخّصة. احجز مسبقاً خدمة نقل مميزة من المطار أو المعبر ولا تقبل سائقاً لا يملك تصريحاً أو تسعيرة شاملة واضحة.',
        fr: 'En pratique : file, contrôle du passeport, déclaration douanière, contrôle éventuel véhicule/bagages, puis rendez-vous avec le véhicule syrien agréé. Réservez à l’avance sur une route aérienne/frontière.',
        de: 'Ablauf: Schlange, Passkontrolle, Zollanmeldung, ggf. Gepäck-/Fahrzeugkontrolle, dann Abholung durch lizenzierte syrische Fahrzeuge. Buchen Sie den Transfer vorab und vermeiden Sie unbekannte Fahrer ohne klare Registrierung.',
      } },
    ],
    faqs: {
      en: [{ q: 'Which border is open longest?', a: 'Masnaa commonly operates 07:00–00:00; Jaber may vary. Confirm your exact travel date, nationality rules, and current status before departure.' }, { q: 'Can a private transfer handle both sides?', a: 'Usually two operators are needed: one outside Syria and a vetted licensed Syrian partner for the Syrian leg.' }],
      ar: [{ q: 'أي معبر أطول ساعات؟', a: 'المصنع يعمل عادةً 07:00–00:00، لكن جابر ومختلف الإجراءات تتطلب التأكد حسب التاريخ والجنسية.' }, { q: 'هل تسير سيارة خاصة عبر الجانبين؟', a: 'غالباً نحتاج سائقاً خارجياً وسائقاً سورياً مرخّصاً للمرحلة داخل سوريا.' }],
      fr: [{ q: 'Quel poste a les horaires les plus longs ?', a: 'Masnaa est généralement ouvert 07 h–00 h ; Jaber varie. Vérifiez toujours votre date et votre nationalité.' }, { q: 'Un seul chauffeur suffit-il ?', a: 'Souvent, il faut un chauffeur côté départ et un partenaire syrien agréé pour la phase syrienne.' }],
      de: [{ q: 'Welche Grenze hat die längsten Zeiten?', a: 'Masnaa ist meist 7–24 Uhr geöffnet. Jaber und nationale Regeln können variieren; prüfen Sie Datum und Staatsangehörigkeit.' }, { q: 'Reicht ein privater Fahrer für beide Seiten?', a: 'Oft sind ein Fahrer am Abfahrtsort und ein lizenzierter syrischer Partner für Syrien nötig.' }],
    },
  },
  {
    slug: 'diaspora-family-visit-guide-syria-2026',
    image: '/images/aleppo-citadel.webp',
    readMins: 8,
    updated: '2026-12-10',
    relatedToolHref: '/tools/sim/',
    relatedToolLabel: { en: 'Compare family connectivity options', ar: 'قارن خيارات الاتصال للعائلة', fr: 'Comparer les options de connexion', de: 'Konnektivitätsoptionen vergleichen' },
    relatedLinks: [{
      href: '/checklist/',
      label: { en: 'Open 2026 family checklist', ar: 'افتح قائمة العائلة 2026', fr: 'Ouvrir la checklist famille', de: 'Familien-Checkliste öffnen' },
    }],
    category: { en: 'Diaspora Visits', ar: 'زيارات المغتربين', fr: 'Visites diaspora', de: 'Diaspora-Besuche' },
    title: {
      en: 'Syrian Diaspora Family Visit Practical Guide (2026)',
      ar: 'دليل الزيارة العملية للعائلات السورية المغتربة 2026',
      fr: 'Guide pratique de visite familiale pour la diaspora syrienne (2026)',
      de: 'Praktischer Familienbesuchs-Guide für die syrische Diaspora (2026)',
    },
    excerpt: {
      en: 'A practical 2026 guide to gifts, family customs, local connectivity, documentation, and dual-citizenship entry reminders.',
      ar: 'دليل عملي لعام 2026 للهدایا وآداب الزيارة والاتصال والتوثيق وتذكيرات دخول مزدوجي الجنسية.',
      fr: 'Guide pratique 2026 sur cadeaux, usages familiaux, connectivité, documents et rappels pour doubles nationalités.',
      de: 'Praxisguide 2026 zu Geschenken, Familiengewohnheiten, Internet, Dokumenten und Doppelstaatsangehörigkeit.',
    },
    sections: [
      { heading: { en: '1. Gifts and family customs', ar: '1. الهدايا وآداب الزيارة العائلية', fr: '1. Cadeaux et coutumes familiales', de: '1. Geschenke und Familienkultur' }, body: {
        en: 'Good gifts include quality chocolate, stable packaged foods, useful children’s items, or a contribution to a household repair or trip expense. Ask relatives what is useful rather than assuming. Call before bringing a larger group, remove shoes where the household does, and follow elders at the first meal; do not photograph family documents or children without consent.',
        ar: 'الهدايا العملية تشمل الشوكولاتة الجيدة والأغذية المعلّبة والعناصر المفيدة للأطفال أو المساهمة في مصروف منزلي. اسأل الأقارب عما يحتاجونه ولا تستنتج وحدك. اتصل قبل تقديم مجموعة كبيرة، واتبع عادة نزع الأحذية، ودع الأقدمين يبدأون الطعام ولا تصور الوثائق والأطفال دون موافقة.',
        fr: 'Apportez des chocolats de qualité, des produits emballés stables ou une contribution utile. Demandez à la famille avant une grosse dépense collective. Appelez avant les visites nombreuses, retirez vos chaussures si demandé et demandez pour toute photo d’enfant ou document.',
        de: 'Gute Geschenke sind Qualitäts-Schokolade, haltbare Lebensmittel oder eine konkrete Haushaltsunterstützung. Fragen Sie vorher. Rufen Sie bei größeren Gruppen an, ziehen Sie Schuhe aus, wenn üblich, und fragen Sie vor Fotos von Kindern oder Dokumenten.',
      } },
      { heading: { en: '2. Connectivity for family stays', ar: '2. الاتصال والخدمة أثناء إقامة العائلة', fr: '2. Connectivité pendant le séjour familial', de: '2. Internet während des Familienaufenthalts' }, body: {
        en: 'Pre-install and test a VPN, messaging apps, and offline maps before departure. Use a local Syriatel or MTN physical SIM for reliable in-country data, keep an international eSIM only for the Lebanon/Jordan transit leg, and save family and border numbers offline. Avoid public Wi-Fi for banking or identity documents.',
        ar: 'ثبّت VPN وتطبيقات المراسلة والخرائط بلا إنترنت قبل السفر. استخدم شريحة Syriatel أو MTN محلية للبيانات داخل سوريا، واحتفظ بـ eSIM دولية فقط لمرحلة لبنان/الأردن، واحفظ أرقام العائلة والمعابر بلا اتصال وتجنب واي فاي عام للمعلومات البنكية.',
        fr: 'Installez VPN, messagerie et cartes hors ligne avant le départ. Achetez une SIM Syriatel/MTN locale en Syrie et gardez l’eSIM mondiale pour le transit. Sauvegardez les numéros hors ligne et évitez le Wi-Fi public pour les données sensibles.',
        de: 'VPN, Messenger und Offlinekarten vor Abreise installieren. In Syrien lokale Syriatel-/MTN-SIM nutzen, internationale eSIM nur für Libanon-/Jordanien-Transit, wichtige Nummern offline speichern und öffentliches WLAN für sensible Daten vermeiden.',
      } },
      { heading: { en: '3. Dual-citizenship entry checklist', ar: '3. قائمة دخول مزدوجي الجنسية', fr: '3. Liste pour doubles nationalités', de: '3. Checkliste für Doppelstaatler' }, body: {
        en: 'Ask the licensed operator or consular source which passport is required for entry and exit, especially for dual Syrian/foreign citizens. Carry originals and copies of passports, civil records, birth certificates, and family documents. Rules change; use a checklist, confirm the exact route, and never rely only on informal airport advice.',
        ar: 'اسأل مكتباً مرخّصاً أو المصدر القنصلي عن الجواز المطلوب للدخول والخروج لمزدوجي الجنسية. احمل الأصول والنسخ من جوازات السفر والسجل المدني وشهادات الميلاد ووثائق العائلة، وتأكد من قواعد المعبر قبل السفر ولا تعتمد على نصائح غير رسمية.',
        fr: 'Confirmez auprès d’un opérateur agréé ou du consulat quel passeport utiliser pour l’entrée/sortie des doubles nationalités. Emportez originaux et copies des documents. Les règles évoluent : vérifiez la route exacte avant le vol.',
        de: 'Klären Sie mit lizenziertem Partner oder Konsulat, welcher Pass bei Ein-/Ausreise für Doppelstaater gilt. Originale und Kopien von Pässen, Familien- und Geburtsurkunden mitführen. Regeln ändern sich; Route stets aktuell prüfen.',
      } },
    ],
    faqs: {
      en: [{ q: 'Should I use an old or new Syrian passport?', a: 'Rules can differ for dual citizens. Confirm in writing with a licensed operator or consular authority for your exact nationality combination.' }, { q: 'What helps family stays go smoothly?', a: 'A local SIM, offline map, updated entry documents, clear cash budget, and one family representative for each transport and meal decision.' }],
      ar: [{ q: 'هل أستخدم الجواز السوري القديم أو الجديد؟', a: 'تختلف القواعد لمزدوجي الجنسية؛ تأكد كتابةً مع مكتب مرخّص أو جهة قنصلية.' }, { q: 'ما الذي يسهل زيارة العائلة؟', a: 'شريحة محلية وخريطة بلا إنترنت ووثائق محدثة وميزانية نقدية واضحة ومسؤول تنسيقي في العائلة.' }],
      fr: [{ q: 'Quel passeport pour un double national ?', a: 'Faites confirmer la combinaison exacte par une autorité agréée ou consulaire avant le voyage.' }, { q: 'Comment préparer le séjour familial ?', a: 'SIM locale, carte hors ligne, documents à jour, budget clair et une personne référente pour le transport et les repas.' }],
      de: [{ q: 'Welchen Pass soll ein Doppelstaater nutzen?', a: 'Für jede Staatsangehörigkeitskombination schriftlich beim lizenzierten Partner oder Konsulat prüfen.' }, { q: 'Was erleichtert Familienbesuche?', a: 'Lokale SIM, Offlinekarte, aktuelle Dokumente, klares Bargeldbudget und eine Familien-Ansprechpartnerperson.' }],
    },
  },
  {
    slug: 'damascus-aleppo-food-restaurants-guide-2026',
    image: '/images/aleppo-mosque.webp',
    readMins: 7,
    updated: '2026-12-10',
    relatedToolHref: '/tools/planner/',
    relatedToolLabel: { en: 'Build a Damascus–Aleppo food route', ar: 'جهّز مسار طعام دمشق وحلب', fr: 'Créer un circuit gastronomique Damas–Alep', de: 'Damaskus–Aleppo-Speiseroute planen' },
    category: { en: 'Food & Culture', ar: 'الطعام والثقافة', fr: 'Cuisine & culture', de: 'Essen & Kultur' },
    title: {
      en: 'Damascus & Aleppo Food, Historic Cafés & Dining Etiquette (2026)',
      ar: 'طعام دمشق وحلب والمقاهي التاريخية وآداب الطعام 2026',
      fr: 'Cuisine de Damas et Alep, cafés historiques et étiquette (2026)',
      de: 'Essen in Damaskus und Aleppo, historische Cafés und Etikette (2026)',
    },
    excerpt: {
      en: 'Signature dishes, historic cafés, Old City dining norms, tipping, hygiene, and a practical food route between Damascus and Aleppo.',
      ar: 'الأطباق المميزة والمقاهي التاريخية وآداب الطعام في المدينتين والإكرامية والنظافة ومسار طعام عملي بين دمشق وحلب.',
      fr: 'Plats emblématiques, cafés historiques, usages du vieux Damas/Alep, pourboires, hygiène et itinéraire gastronomique.',
      de: 'Typische Gerichte, historische Cafés, Essgewohnheiten, Trinkgeld, Hygiene und eine praktische Speiseroute.',
    },
    sections: [
      { heading: { en: '1. Signature Damascus and Aleppo dishes', ar: '1. الأطباق المميزة في دمشق وحلب', fr: '1. Spécialités de Damas et Alep', de: '1. Typische Gerichte aus Damaskus und Aleppo' }, body: {
        en: 'Damascus favorites include kibbeh, fattoush, lamb dishes, muhammara, and pistachio sweets. Aleppo is known for Aleppian kibbeh, kawareh, qaws bhaleb, spiced coffee, and pistachio-heavy pastries. Ask for spice level because Aleppian pepper and pepper paste can be hotter than expected. Choose busy restaurants with high turnover and visible cold-storage practice.',
        ar: 'تشمل دمشق الكبّة والفتوش واللحوم والمحمّرة والحلوى بالفستق. وتشتهر حلب بأنواع الكبة والكوارع والقوزي والقهوة والحلويات بالفستق. اسأل عن درجة الحرارة فالبهارات الحلبية قد تكون أقوى من المتوقع. اختر مطعماً مزدحماً وبتحريك جيد للأطعمة وتبريد واضح.',
        fr: 'Damas propose kibbeh, fattoush, agneau, muhammara et pâtisseries pistache. Alep est célèbre pour ses nombreuses versions de kibbeh, kawareh, café épicé et baklava pistache. Demandez le niveau de piquant et choisissez les lieux fréquentés.',
        de: 'Damaskus bietet Kibbeh, Fattusch, Lammgerichte, Muhammara und Pistazien-Süßspeisen. Aleppo steht für vielfältige Kibbeh, Kawareh, Gewürzkaffee und Pistaziengebäck. Bei Schärfe vorher fragen und frequentierte Orte mit Kühllogik wählen.',
      } },
      { heading: { en: '2. Historic cafés and Old City norms', ar: '2. المقاهي التاريخية وآداب المدينة القديمة', fr: '2. Cafés historiques et usages des vieilles villes', de: '2. Historische Cafés und Altstadt-Regeln' }, body: {
        en: 'In Damascus, café seating around traditional courtyards is often leisurely and social. In Aleppo, historic coffee houses and sweet shops may have limited seating. Let the host seat you, share plates when appropriate, accept tea or coffee as a courtesy, and ask before photographing the staff or musicians. Table service is usually preferable for first-time visitors.',
        ar: 'في دمشق يجلس الزوار في الساحات التقليدية بتأنٍ واجتماعية، وفي حلب قد تكون مقاعد المقاهي التاريخية محدودة. دع المضيف يحدد المكان، شارك الأطباق عند الملاءمة، واقبل القهوة كإكرام عادةً، واسأل قبل تصوير العاملين أو الفنانين.',
        fr: 'À Damas, les cafés prennent leur temps dans les cours traditionnelles. À Alep, les places peuvent être limitées. Laissez le patron placer les invités, partagez quand approprié et demandez avant toute photo du personnel ou des musiciens.',
        de: 'In Damaskus sind traditionelle Hofcafés gesellig und entspannt. In Aleppo sind historische Cafés und Süßwarenläden oft klein. Lassen Sie sich platzieren, teilen Sie Gerichte, nehmen Sie Tee als Gastfreundschaft an und fragen Sie vor Fotos.',
      } },
      { heading: { en: '3. Tipping, hygiene and food allergies', ar: '3. الإكراميات والنظافة والحساسية', fr: '3. Pourboires, hygiène et allergies', de: '3. Trinkgeld, Hygiene und Allergien' }, body: {
        en: 'A 5–10% tip is appreciated when no service charge is clearly included. Use bottled or filtered water, peel fruit, avoid pre-cut food in warm conditions, and carry an allergy card in Arabic. Confirm nuts and dairy because Aleppian sweets, tahini sauces, and desserts commonly contain pistachio or sesame.',
        ar: 'الإكرامية 5–10% مقدّرة عند عدم وجود خدمة مشمولة. اشرب ماءً معبأً أو مرشحاً، وتجنب الفاكهة مقطعة في الجو الحار، واحمل بطاقة حساسية بالعربية، وتأكد من المكسرات ومشتقات الحليب والفستق والسمسم.',
        fr: 'Un pourboire de 5–10 % est apprécié sans frais de service. Eau en bouteille ou filtrée, fruits lavés, attention aux noix, lait, pistache et sésame dans les sauces et pâtisseries.',
        de: '5–10 % Trinkgeld sind bei fehlender Servicegebühr üblich. Wasser/Obst prüfen, Allergiekarte auf Arabisch mitführen und wegen Tahini, Nüssen, Pistazien und Milch nachfragen.',
      } },
    ],
    faqs: {
      en: [{ q: 'Can I find vegetarian food?', a: 'Yes, fattoush, hummus, lentils, muhammara, and vegetable mezze are common, but confirm stocks and shared cooking oil.' }, { q: 'Is tap water safe to drink?', a: 'Most travelers should use bottled or filtered water, especially in the first days.' }],
      ar: [{ q: 'هل توجد خيارات نباتية؟', a: 'نعم، الفتوش والحمص والعدس والمحمرة والمقبلات النباتية متوفرة، وتأكد من زيت الطهي المشترك.' }, { q: 'هل ماء الحنفية صالح للشرب؟', a: 'يفضل المسافرون استخدام ماء معبأ أو مرشح خاصةً في الأيام الأولى.' }],
      fr: [{ q: 'Existe-t-il des options végétariennes ?', a: 'Oui : fattoush, houmous, lentilles, muhammara et mezzés végétaux. Vérifiez les huiles et stocks communs.' }, { q: 'Peut-on boire l’eau du robinet ?', a: 'Privilégiez l’eau en bouteille ou filtrée pour les voyageurs.' }],
      de: [{ q: 'Gibt es vegetarische Gerichte?', a: 'Ja, Fattusch, Hummus, Linsen, Muhammara und Gemüse-Mezze. Öl und gemeinsame Zubereitung vorher prüfen.' }, { q: 'Ist Leitungswasser sicher?', a: 'Reisende sollten besonders am Anfang Flaschen- oder gefiltertes Wasser nutzen.' }],
    },
  },
];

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
];

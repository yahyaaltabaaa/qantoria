import type { LocaleCode } from './locales';

/* ------------------------------------------------------------------ */
/* Inquiry form                                                        */
/* ------------------------------------------------------------------ */

export interface InquiryCopy {
  name: string;
  email: string;
  phone: string;
  type: string;
  types: [string, string][];
  notes: string;
  notesPlaceholder: string;
  moreDetails: string;
  dates: string;
  travelers: string;
  item: string;
  cities: string;
  budget: string;
  send: string;
  sending: string;
  privacyNote: string;
  privacyLink: string;
  required: string;
  emailInvalid: string;
  phoneInvalid: string;
  captchaRequired: string;
  sentTitle: string;
  sentBody: string;
  reference: string;
  whatsappFollowUp: string;
  errorTitle: string;
  errorBody: string;
  errorWhatsApp: string;
  draftWarning: string;
}

export const inquiryCopy: Record<LocaleCode, InquiryCopy> = {
  en: {
    name: 'Full name',
    email: 'Email',
    phone: 'Phone (optional)',
    type: 'What do you need?',
    types: [
      ['general', 'General inquiry'],
      ['journey', 'Curated journey'],
      ['package', 'Package quote'],
      ['planner', 'Custom trip plan'],
      ['service', 'Service request'],
      ['transfer', 'Airport or border transfer'],
      ['visa', 'Visa assistance'],
    ],
    notes: 'Tell us about your trip',
    notesPlaceholder: 'Who is travelling, when, which cities, and any questions you have…',
    moreDetails: 'Add trip details (optional)',
    dates: 'Preferred dates',
    travelers: 'Travelers',
    item: 'Package or service',
    cities: 'Cities or route',
    budget: 'Budget',
    send: 'Send request',
    sending: 'Sending…',
    privacyNote: 'We use your details only to reply to this request.',
    privacyLink: 'Privacy',
    required: 'Please enter your name and an email address or phone number.',
    emailInvalid: 'That email address doesn’t look right.',
    phoneInvalid: 'That phone number doesn’t look right.',
    captchaRequired: 'Please complete the security check first.',
    sentTitle: 'Request sent — thank you',
    sentBody: 'Our team will reply with next steps. Keep your reference number in case you contact us again.',
    reference: 'Reference',
    whatsappFollowUp: 'Continue on WhatsApp',
    errorTitle: 'We couldn’t send your request',
    errorBody: 'This is usually temporary and your details are still in the form. Please try again in a moment.',
    errorWhatsApp: 'Or message us on WhatsApp',
    draftWarning: 'Local draft storage is unavailable in this browser.',
  },
  ar: {
    name: 'الاسم الكامل',
    email: 'البريد الإلكتروني',
    phone: 'الهاتف (اختياري)',
    type: 'ما الذي تحتاجه؟',
    types: [
      ['general', 'استفسار عام'],
      ['journey', 'رحلة مختارة'],
      ['package', 'طلب عرض باقة'],
      ['planner', 'خطة رحلة مخصصة'],
      ['service', 'طلب خدمة'],
      ['transfer', 'توصيل من المطار أو المعبر'],
      ['visa', 'مساعدة في التأشيرة'],
    ],
    notes: 'حدّثنا عن رحلتك',
    notesPlaceholder: 'من سيسافر، ومتى، وأي مدن تريد زيارتها، وأي أسئلة لديك…',
    moreDetails: 'إضافة تفاصيل الرحلة (اختياري)',
    dates: 'المواعيد المفضلة',
    travelers: 'عدد المسافرين',
    item: 'الباقة أو الخدمة',
    cities: 'المدن أو المسار',
    budget: 'الميزانية',
    send: 'إرسال الطلب',
    sending: 'جارٍ الإرسال…',
    privacyNote: 'نستخدم بياناتك فقط للرد على هذا الطلب.',
    privacyLink: 'الخصوصية',
    required: 'يرجى إدخال اسمك مع بريد إلكتروني أو رقم هاتف.',
    emailInvalid: 'صيغة البريد الإلكتروني غير صحيحة.',
    phoneInvalid: 'صيغة رقم الهاتف غير صحيحة.',
    captchaRequired: 'يرجى إكمال التحقق الأمني أولاً.',
    sentTitle: 'تم إرسال طلبك — شكراً لك',
    sentBody: 'سيردّ عليك فريقنا بالخطوات التالية. احتفظ بالرقم المرجعي إن احتجت إلى التواصل معنا لاحقاً.',
    reference: 'الرقم المرجعي',
    whatsappFollowUp: 'المتابعة عبر واتساب',
    errorTitle: 'تعذّر إرسال طلبك',
    errorBody: 'غالباً تكون المشكلة مؤقتة، وبياناتك ما زالت في النموذج. يرجى المحاولة مرة أخرى بعد قليل.',
    errorWhatsApp: 'أو راسلنا عبر واتساب',
    draftWarning: 'حفظ المسودة المحلية غير متاح في هذا المتصفح.',
  },
  fr: {
    name: 'Nom complet',
    email: 'E-mail',
    phone: 'Téléphone (facultatif)',
    type: 'De quoi avez-vous besoin ?',
    types: [
      ['general', 'Demande générale'],
      ['journey', 'Circuit sur mesure'],
      ['package', 'Devis de circuit'],
      ['planner', 'Projet de voyage personnalisé'],
      ['service', 'Demande de service'],
      ['transfer', 'Transfert aéroport ou frontière'],
      ['visa', 'Aide au visa'],
    ],
    notes: 'Parlez-nous de votre voyage',
    notesPlaceholder: 'Qui voyage, quand, quelles villes, et vos questions…',
    moreDetails: 'Ajouter des détails (facultatif)',
    dates: 'Dates souhaitées',
    travelers: 'Voyageurs',
    item: 'Circuit ou service',
    cities: 'Villes ou itinéraire',
    budget: 'Budget',
    send: 'Envoyer la demande',
    sending: 'Envoi…',
    privacyNote: 'Vos données servent uniquement à répondre à cette demande.',
    privacyLink: 'Confidentialité',
    required: 'Veuillez saisir votre nom et une adresse e-mail ou un numéro de téléphone.',
    emailInvalid: 'Cette adresse e-mail semble incorrecte.',
    phoneInvalid: 'Ce numéro de téléphone semble incorrect.',
    captchaRequired: 'Veuillez d’abord valider la vérification de sécurité.',
    sentTitle: 'Demande envoyée — merci',
    sentBody: 'Notre équipe vous répondra avec les prochaines étapes. Conservez votre référence si vous nous recontactez.',
    reference: 'Référence',
    whatsappFollowUp: 'Continuer sur WhatsApp',
    errorTitle: 'Nous n’avons pas pu envoyer votre demande',
    errorBody: 'Il s’agit généralement d’un problème temporaire et vos informations sont toujours dans le formulaire. Veuillez réessayer dans un instant.',
    errorWhatsApp: 'Ou écrivez-nous sur WhatsApp',
    draftWarning: 'Le stockage local des brouillons est indisponible.',
  },
  de: {
    name: 'Vollständiger Name',
    email: 'E-Mail',
    phone: 'Telefon (optional)',
    type: 'Wobei können wir helfen?',
    types: [
      ['general', 'Allgemeine Anfrage'],
      ['journey', 'Individuelle Reise'],
      ['package', 'Pauschalangebot'],
      ['planner', 'Individuelle Reiseplanung'],
      ['service', 'Serviceanfrage'],
      ['transfer', 'Flughafen- oder Grenztransfer'],
      ['visa', 'Visumhilfe'],
    ],
    notes: 'Erzählen Sie uns von Ihrer Reise',
    notesPlaceholder: 'Wer reist, wann, welche Städte und welche Fragen Sie haben…',
    moreDetails: 'Reisedetails ergänzen (optional)',
    dates: 'Wunschtermin',
    travelers: 'Reisende',
    item: 'Reise oder Leistung',
    cities: 'Städte oder Route',
    budget: 'Budget',
    send: 'Anfrage senden',
    sending: 'Wird gesendet …',
    privacyNote: 'Wir verwenden Ihre Angaben nur, um auf diese Anfrage zu antworten.',
    privacyLink: 'Datenschutz',
    required: 'Bitte geben Sie Ihren Namen und eine E-Mail-Adresse oder Telefonnummer an.',
    emailInvalid: 'Diese E-Mail-Adresse scheint nicht zu stimmen.',
    phoneInvalid: 'Diese Telefonnummer scheint nicht zu stimmen.',
    captchaRequired: 'Bitte schließen Sie zuerst die Sicherheitsprüfung ab.',
    sentTitle: 'Anfrage gesendet — danke',
    sentBody: 'Unser Team meldet sich mit den nächsten Schritten. Bewahren Sie Ihre Referenznummer für Rückfragen auf.',
    reference: 'Referenz',
    whatsappFollowUp: 'Auf WhatsApp weiterschreiben',
    errorTitle: 'Ihre Anfrage konnte nicht gesendet werden',
    errorBody: 'Meist ist das nur vorübergehend, und Ihre Angaben stehen noch im Formular. Bitte versuchen Sie es gleich noch einmal.',
    errorWhatsApp: 'Oder schreiben Sie uns auf WhatsApp',
    draftWarning: 'Lokale Entwürfe sind in diesem Browser nicht verfügbar.',
  },
};

/* ------------------------------------------------------------------ */
/* Contact page + WhatsApp                                             */
/* ------------------------------------------------------------------ */

export interface ContactCopy {
  lead: string;
  quickTitle: string;
  whatsapp: string;
  whatsappAria: string;
  emailUs: string;
  greeting: string;
  packageIntro: (title: string) => string;
  followUp: (reference: string) => string;
}

export const contactCopy: Record<LocaleCode, ContactCopy> = {
  en: {
    lead: 'Tell us what you have in mind and our team will reply with a tailored plan and clear next steps.',
    quickTitle: 'Prefer to write directly?',
    whatsapp: 'WhatsApp',
    whatsappAria: 'Chat with Qantoria on WhatsApp',
    emailUs: 'Email us',
    greeting: 'Hello Qantoria, I’d like help planning a trip to Syria.',
    packageIntro: (title) => `Hello Qantoria, I’m interested in “${title}”.`,
    followUp: (reference) => `Hello Qantoria, I just sent a request (reference ${reference}).`,
  },
  ar: {
    lead: 'أخبرنا بما تخطط له، وسيردّ عليك فريقنا بخطة مناسبة وخطوات واضحة.',
    quickTitle: 'تفضّل المراسلة المباشرة؟',
    whatsapp: 'واتساب',
    whatsappAria: 'تواصل مع قنتوريا عبر واتساب',
    emailUs: 'راسلنا بالبريد',
    greeting: 'مرحباً قنتوريا، أودّ المساعدة في تخطيط رحلة إلى سوريا.',
    packageIntro: (title) => `مرحباً قنتوريا، أنا مهتم بـ «${title}».`,
    followUp: (reference) => `مرحباً قنتوريا، أرسلت للتو طلباً (الرقم المرجعي ${reference}).`,
  },
  fr: {
    lead: 'Dites-nous ce que vous avez en tête : notre équipe vous répond avec un plan sur mesure et les prochaines étapes.',
    quickTitle: 'Vous préférez nous écrire directement ?',
    whatsapp: 'WhatsApp',
    whatsappAria: 'Discuter avec Qantoria sur WhatsApp',
    emailUs: 'Nous écrire par e-mail',
    greeting: 'Bonjour Qantoria, j’aimerais de l’aide pour préparer un voyage en Syrie.',
    packageIntro: (title) => `Bonjour Qantoria, le circuit « ${title} » m’intéresse.`,
    followUp: (reference) => `Bonjour Qantoria, je viens d’envoyer une demande (référence ${reference}).`,
  },
  de: {
    lead: 'Erzählen Sie uns, was Sie vorhaben – unser Team antwortet mit einem passenden Plan und klaren nächsten Schritten.',
    quickTitle: 'Lieber direkt schreiben?',
    whatsapp: 'WhatsApp',
    whatsappAria: 'Mit Qantoria auf WhatsApp chatten',
    emailUs: 'Per E-Mail schreiben',
    greeting: 'Hallo Qantoria, ich hätte gern Hilfe bei der Planung einer Syrien-Reise.',
    packageIntro: (title) => `Hallo Qantoria, ich interessiere mich für „${title}“.`,
    followUp: (reference) => `Hallo Qantoria, ich habe gerade eine Anfrage gesendet (Referenz ${reference}).`,
  },
};

/* ------------------------------------------------------------------ */
/* Cookie / analytics consent                                          */
/* ------------------------------------------------------------------ */

export interface ConsentCopy {
  title: string;
  body: string;
  accept: string;
  reject: string;
  privacy: string;
  settings: string;
}

export const consentCopy: Record<LocaleCode, ConsentCopy> = {
  en: {
    title: 'Your privacy choices',
    body: 'We use Google Tag Manager to understand how the site is used. It stays off unless you accept. Advertising storage is never enabled.',
    accept: 'Accept analytics',
    reject: 'Reject',
    privacy: 'Privacy details',
    settings: 'Cookie settings',
  },
  ar: {
    title: 'خياراتك بخصوص الخصوصية',
    body: 'نستخدم Google Tag Manager لفهم كيفية استخدام الموقع، ولا يعمل إلا إذا وافقت. ولا نفعّل تخزين الإعلانات إطلاقاً.',
    accept: 'الموافقة على التحليلات',
    reject: 'رفض',
    privacy: 'تفاصيل الخصوصية',
    settings: 'إعدادات الكوكيز',
  },
  fr: {
    title: 'Vos choix de confidentialité',
    body: 'Nous utilisons Google Tag Manager pour comprendre l’usage du site. Il reste désactivé sauf si vous acceptez. Le stockage publicitaire n’est jamais activé.',
    accept: 'Accepter la mesure d’audience',
    reject: 'Refuser',
    privacy: 'Détails',
    settings: 'Paramètres des cookies',
  },
  de: {
    title: 'Ihre Datenschutz-Einstellungen',
    body: 'Wir nutzen den Google Tag Manager, um die Nutzung der Website zu verstehen. Er bleibt deaktiviert, solange Sie nicht zustimmen. Werbespeicherung wird nie aktiviert.',
    accept: 'Analyse zulassen',
    reject: 'Ablehnen',
    privacy: 'Datenschutz',
    settings: 'Cookie-Einstellungen',
  },
};

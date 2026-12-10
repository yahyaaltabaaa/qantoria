# Qantoria — Brand Identity & Design System (`BRAND_IDENTITY.md`)

> **النسخة المعتمدة (v2.0 — Vibrant Mediterranean Travel House)**  
> المرجع الرسمي للهوية البصرية، الشعار، نظام الألوان والخطوط، ومنظومة الأنيميشن لموقع ومكتب السفر **`Qantoria`** (`qantoria.com`) — مصمّم ليكون مصدر الحقيقة الوحيد لـ Claude داخل Cursor.

---

## 1. جوهر العلامة التجارية والتموضع (Brand Essence & Positioning)

| البند | التعريف الرسمي |
| :--- | :--- |
| **اسم العلامة (LTR)** | **Qantoria** |
| **اسم العلامة (RTL)** | **قنتوريا** |
| **النطاق الرسمي** | `https://qantoria.com` |
| **التموضع الاستراتيجي** | **مكتب سياحة وسفر عصري فائق الاحترافية (Modern Boutique Travel Agency)** يقدم الباقات السياحية، الرحلات المنظمة والخاصة، العروض الفندقية، استقبال المطارات والمعابر، وتصميم المسارات المخصصة إلى سوريا (مع بنية مرنة للتوسع لوجهات أخرى مستقبلاً). |
| **ميزة التنافسية (Product Edge)** | نجمع بين **خبرة وموثوقية الوكالة المحلية** وبين **أدوات تخطيط تفاعلية ذكية** (مخطط الرحلة والميزانية على الخريطة، فاحص الفيزا والمعابر، محوّل الليرة السورية الجديدة 2026، مقارن الإنترنت، وأدلة الوصول حسب بلد المسافر) تعمل كمحركات سيو وتحويل مباشر عبر WhatsApp وTelegram. |
| **الشخصية البصرية** | **Vibrant Mediterranean Modernity** — حيوية، مشرقة، انسيابية، وواثقة؛ تبتعد عن الجمود الرسمي الكلاسيكي وتبتعد عن فوضى وكالات السفر التقليدية. |
| **نبرة الصوت (Tone of Voice)** | دافئة، واضحة، عملية، وشفافة في الأسعار والتواريخ — تجعل المسافر الأوروبي والعربي يشعر أن لديه صديقاً خبيراً يرتّب له كل تفصيل بأمان ومرونة. |

---

## 2. نظام الشعار المعتمد (`qantoria-logo.svg`)

### 2.1 الفكرة الهندسية للشعار (Flowing Ribbon Q)
شعار **`Qantoria`** المعتمد هو **حرف `Q` انسيابي بشريط مزدوج (Flowing Ribbon Q)** يجمع بين حركة الأفق والبحر المتوسط ومسار الرحلة المفتوح، ويتكوّن من 4 مسارات SVG نظيفة وقابلة للتحريك المستقل:
1. **`#q-ribbon-outer`:** القوس الانسيابي الرئيسي لحرف `Q` بتدرّج البترولي العميق إلى التركواز المتوسطي.
2. **`#q-ribbon-inner`:** طيّة العمق الداخلية التي تمنح الحرف بُعداً حياً دون تعقيد ثلاثي الأبعاد ثقيل.
3. **`#q-wave-primary`:** الذيل السفلي العميق (البترولي الداكن) الذي يرسّخ شكل حرف `Q`.
4. **`#q-wave-luminous`:** الموجة العلوية المضيئة (التركواز المشرق) التي تعطي إحساس الانطلاق والحركة.

### 2.2 قواعد استخدام الشعار (Logo Guardrails)
- **المساحة الآمنة (Clear Space):** مسافة فارغة لا تقل عن `25%` من ارتفاع الرمز حول الشعار.
- **النسخ المعتمدة:**
  - **على الخلفيات الفاتحة (`Warm Ivory / White`):** الرمز بتدرّج البترولي والتركواز، النص بالبترولي الداكن `#07333D`، والخطوط الفاصلة بالذهبي العنبري `#D98A32`.
  - **على الخلفيات الداكنة (`Deep Petrol Dark`):** النص بـ `#F7F9FA`، القوس الرئيسي بـ `#1AB5BE`، والموجة العلوية بـ `#E9A44C`.
  - **أيقونة الجوال والـ Favicon:** استخدام مجموعة `#qantoria-mark` وحدها داخل مربع `viewBox="12 10 112 102"` مع خلفية `#052E38` أو شفافة.
- **في الواجهة العربية (`dir="rtl"`):** يُحفظ اتجاه الرمز `#qantoria-mark` داخل `dir="ltr"` لعدم عكس حرف `Q`، بينما تتمركز الكلمة الثنائية `QANTORIA / قنتوريا` بشكل متوازن تماماً.

---

## 3. نظام الألوان ومتغيرات Tailwind CSS v4 (`@theme`)

تجمع الهوية بين **البترولي المتوسطي العميق والتركواز المشرق** (ثقة، سفر، انتعاش، وحداثة) مع **العنبري الذهبي الدافئ** (للأزرار عالية التحويل، العروض، والدفء البشري) فوق خلفية **عاجية دافئة ناعمة** تريح العين وتبرز صور المدن والباقات.

### 3.1 جدول الألوان الرسمي (WCAG AA/AAA Verified)

| الاسم الوظيفي | Hex | الدور والاستخدام | التباين |
| :--- | :--- | :--- | :--- |
| **Deep Petrol Ink** | `#072B33` | النصوص الأساسية في الوضع الفاتح، الهيدر الداكن، الـ Footer | `15.4:1` على `#FBF9F5` |
| **Mediterranean Teal** | `#0B5D6B` | اللون الرئيسي للعلامة التجارية، الروابط، العناوين الثانوية | `7.2:1` على `#FBF9F5` |
| **Luminous Turquoise** | `#14A3AE` | التمييز البصري، موجات الشعار، التفاعلات الحركية، شارات الأدوات | للعناصر البصرية وعلى الداكن |
| **Warm Amber CTA** | `#D9822B` | أزرار العروض والتمييز، شارات الباقات المميزة، أيقونات الجذب | للشارات والحدود والأزرار الداكنة |
| **Amber Deep Text** | `#A35A14` | نصوص عنبرية مقروءة فوق الخلفيات الفاتحة | `5.1:1` على `#FBF9F5` |
| **Action Emerald** | `#0E6E5D` | أزرار الحجز الرئيسية وواتساب (`Primary CTA`) | `5.9:1` مع نص أبيض |
| **Warm Ivory** | `#FBF9F5` | الخلفية الرئيسية الدافئة والمشرقة للموقع | سطح أساسي |
| **Pure Alabaster** | `#FFFFFF` | البطاقات، الأدوات التفاعلية، نماذج الطلب | سطح مرتفع |
| **Soft Sea Mist** | `#EEF5F6` | خلفيات أقسام الأدوات والبطاقات المميزة (تباين لطيف ومنعش) | سطح ثانوي |
| **Sand Mist Border** | `#DCE6E8` | الحدود الناعمة (`1px`) والفواصل الدقيقة | تباين هيكلي |
| **Slate Muted** | `#4E6269` | النصوص الثانوية، التواريخ، التسميات التوضيحية | `6.1:1` على `#FBF9F5` |
| **Night Petrol (Dark BG)** | `#06181E` | خلفية الوضع الداكن وأقسام الـ Hero السينمائية | سطح داكن أساسي |
| **Night Surface** | `#0D252D` | بطاقات الوضع الداكن | سطح داكن مرتفع |

### 3.2 كود `@theme` الجاهز لـ Tailwind CSS v4 (`src/styles/global.css`)
```css
@import "tailwindcss";

@theme {
  /* Core Brand Palette */
  --color-petrol: #072B33;
  --color-petrol-muted: #4E6269;
  --color-teal: #0B5D6B;
  --color-teal-hover: #084854;
  --color-turquoise: #14A3AE;
  --color-turquoise-soft: #E3F6F7;

  /* Warm Conversion Accents */
  --color-amber: #D9822B;
  --color-amber-hover: #BD6D1E;
  --color-amber-text: #A35A14;
  --color-amber-luminous: #F0A952;
  --color-action: #0E6E5D;
  --color-action-hover: #0A5447;

  /* Light Surfaces */
  --color-ivory: #FBF9F5;
  --color-alabaster: #FFFFFF;
  --color-seamist: #EEF5F6;
  --color-border-soft: #DCE6E8;

  /* Dark Cinematic Surfaces */
  --color-night: #06181E;
  --color-night-surface: #0D252D;
  --color-night-border: #1A3A45;
  --color-night-text: #F2F7F8;
  --color-night-muted: #94B0B8;

  /* Semantic Status */
  --color-success: #157F5B;
  --color-warning: #C97A16;
  --color-danger: #C53939;
  --color-info: #126E99;

  /* Typography Families */
  --font-display-ltr: "Outfit", "Plus Jakarta Sans", system-ui, sans-serif;
  --font-sans-ltr: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
  --font-display-rtl: "Alexandria", "IBM Plex Sans Arabic", sans-serif;
  --font-sans-rtl: "IBM Plex Sans Arabic", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;

  /* Motion Easing Tokens */
  --ease-qantoria: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-fluid: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-reveal: cubic-bezier(0.77, 0, 0.175, 1);

  /* Radii & Elevation */
  --radius-card: 1.25rem;
  --radius-pill: 9999px;
  --shadow-card: 0 18px 44px -18px rgb(7 43 51 / 0.12);
  --shadow-floating: 0 26px 64px -16px rgb(7 43 51 / 0.22);
}

:root {
  --font-display: var(--font-display-ltr);
  --font-sans: var(--font-sans-ltr);
}
:root[dir="rtl"] {
  --font-display: var(--font-display-rtl);
  --font-sans: var(--font-sans-rtl);
}
```

---

## 4. نظام الخطوط والتايبوغرافي (Modern Vibrant Typography)

انتقلنا في العناوين اللاتينية من الخط الكلاسيكي الرسمي إلى **`Outfit`** (هندسي عصري، ودود، وحيوي جداً، ينسجم تلقائياً مع **`Alexandria`** العربي ومع انسيابية الشعار الجديد). جميع الخطوط **مستضافة ذاتياً (`@fontsource` / WOFF2)** لضمان `CLS = 0.00` وسرعة تحميل فائقة.

| الدور | اللاتينية (`EN / FR / DE / NL / TR / SV`) | العربية (`AR — RTL`) | الأوزان |
| :--- | :--- | :--- | :--- |
| **العناوين الكبرى (Display)** | **Outfit** (حديث، حيوي، غير جامد) | **Alexandria** (هندسي عصري متناغم) | `600`, `700` |
| **النصوص والواجهات (Body / UI)** | **Plus Jakarta Sans** | **IBM Plex Sans Arabic** | `400`, `500`, `600`, `700` |
| **الأرقام والعملات (Data)** | **JetBrains Mono** (`tabular-nums`) | **IBM Plex Sans Arabic** (`tabular-nums`) | `500`, `600` |

### سلم القياسات المتجاوب (`clamp`)
- **Hero H1:** `clamp(2.35rem, 5.2vw, 4.75rem)` — `line-height: 1.06` (LTR) / `1.22` (RTL)
- **Section H2:** `clamp(1.75rem, 3.3vw, 3rem)` — `line-height: 1.14` (LTR) / `1.28` (RTL)
- **Card H3:** `clamp(1.2rem, 1.7vw, 1.55rem)` — `line-height: 1.25` (LTR) / `1.38` (RTL)
- **Body Standard:** `1rem` (`16px`), `line-height: 1.75`
- **قاعدة RTL صارمة:** يُمنع تماماً استخدام `letter-spacing` موجب على النصوص العربية، وتُستخدم الخصائص المنطقية فقط (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, `text-end`).

---

## 5. منظومة الأنيميشن السينمائي والأداء (`GSAP` + `Lenis` + `View Transitions` + `Motion`)

### 5.1 شخصية الحركة (*Fluid Horizon*)
حركة سلسة ومشرقة مستوحاة من انسيابية شريط الشعار نفسه — سريعة الاستجابة، بفيزياء ناعمة (`power3.out` / `expo.out`)، ومصممة للعمل على **60fps** دون المساس بـ Core Web Vitals.

### 5.2 أنيميشن الشعار المرجعي (`GSAP`)
```ts
import gsap from "gsap";

export function animateQantoriaLogo(scope: Element) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const ctx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from("#q-ribbon-outer", { scale: 0.86, rotate: -14, opacity: 0, transformOrigin: "62px 58px", duration: 0.7 })
      .from("#q-ribbon-inner", { opacity: 0, duration: 0.45 }, "-=0.4")
      .from("#q-wave-primary", { x: -16, opacity: 0, duration: 0.5 }, "-=0.35")
      .from("#q-wave-luminous", { x: -22, y: 6, opacity: 0, duration: 0.55 }, "-=0.4")
      .from("#qantoria-wordmark", { y: 10, opacity: 0, duration: 0.45 }, "-=0.3");
  }, scope);

  return () => ctx.revert();
}
```

### 5.3 قواعد الأنيميشن وحماية السيو (Non-Negotiable CWV Guardrails)
1. **عدم إخفاء LCP:** صورة الـ Hero الرئيسية و`<h1>` تُرسم فوراً بـ `opacity: 1` و`fetchpriority="high"`.
2. **التقسيم النصي الآمن للغة العربية:** `SplitText` يستخدم `lines` أو `words` في العربية فقط (ممنوع `chars` حتى لا تنفصل الحروف العربية).
3. **تزامن Lenis + ScrollTrigger:** حلقة `gsap.ticker` واحدة فقط، مع تنظيف كامل عبر `ctx.revert()` و`ScrollTrigger.getAll().forEach(t => t.kill())` داخل `astro:before-swap`.
4. **خصائص GPU فقط:** `transform`, `opacity`, `clip-path` — مع احترام كامل لـ `prefers-reduced-motion: reduce`.

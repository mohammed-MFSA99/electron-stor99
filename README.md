<div dir="rtl">

# إلكترون | متجر مكوّنات إلكترونية في اليمن

[English](#english) · [زيارة المتجر](https://electron-stor99.vercel.app/) · [جرّب مساعد المشاريع](https://electron-stor99.vercel.app/#ai-assembler)

## نبذة عن المشروع وأهدافه

كيف تختار قطع محطة طقس مكتبية إذا كنت تعرف ما تريد قياسه ولا تعرف أسماء الحساسات؟ في إلكترون يمكنك وصف الفكرة بالعربية أو اختيار مشروع جاهز، ثم مراجعة القطع المقترحة وتوافقها وتكلفتها بالدولار قبل الطلب.

هدف المشروع تقليل أخطاء اختيار القطع، وتوضيح التكلفة، وتمكين المستخدم من حفظ قائمته والعودة إليها.

## لقطات من المتجر

![واجهة إلكترون على الكمبيوتر](docs/home.png)

[مساعد المشاريع](docs/assistant.png) · [واجهة الجوال](docs/mobile.png) · [كتالوج المنتجات](docs/catalog.png)

## المزايا وأقسام المتجر

- ابحث في المنتجات أو صفّها حسب الفئة، ثم راجع مواصفات كل قطعة.
- جرّب مشروع محطة الطقس، وراجع الكميات وملاحظات التوافق والتكلفة قبل إضافة القطع إلى السلة.
- سجّل الدخول بالبريد أو بحساب Google لحفظ المشروع وفتحه لاحقًا من درج المشاريع.
- عدّل السلة وافتح مسودة الطلب في واتساب. يراجع المستخدم الرسالة ويرسلها بنفسه.
- تعرّف على خدمة الصيانة واقرأ الأسئلة الشائعة من الصفحة الرئيسية.

## التقنيات وهيكل المشروع

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Motion · Swiper · Lucide · Zod · Supabase · Gemini · Vercel

```text
src/
  app/           Next.js · api/assemble · auth/callback
  components/    sections · overlays
  context/       React state
  data/          Local data
  lib/           Catalog and project logic
  types/         TypeScript
public/          Images and fonts
supabase/        schema.sql
docs/            Screenshots
```

## المتطلبات والتثبيت

يتطلب التشغيل Git وnpm وNode.js بإصدار 20.9 أو أحدث وصلاحية الوصول إلى المستودع.

```sh
git clone https://github.com/mohammed-MFSA99/electron-stor99.git
cd electron-stor99
npm ci
```

لتجربة الحسابات والحفظ، جهّز مشروع Supabase للتطوير وشغّل [ملف الجداول والبيانات الأولية](supabase/schema.sql) في محرّر SQL بمشروع جديد. لتسجيل الدخول عبر Google، فعّل المزوّد وأضف `http://localhost:3000/auth/callback` إلى روابط إعادة التوجيه المسموح بها.

أنشئ ملف `.env.local` في جذر المشروع واملأ القيم التالية. استخدم مفتاح Gemini على الخادم فقط لتوليد اقتراحات الأفكار الجديدة. يمكنك اختيار النموذج عبر `GEMINI_MODEL`. احتفظ بالمفاتيح خارج Git.

```dotenv
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
GEMINI_API_KEY=
```

## التشغيل والفحص

شغّل `npm run dev` وافتح [المتجر المحلي](http://localhost:3000). استخدم `npm run lint` لفحص الكود، ثم `npm run build` و`npm start` لتجربة نسخة الإنتاج محليًا.

## التصميم المتجاوب والدروس المستفادة

تدعم الواجهة العربية اتجاه الكتابة من اليمين إلى اليسار. يتحول عرض المنتجات من شبكة واسعة إلى أعمدة أقل على الجوال. كان من التحديات عرض مواصفات القطع مع الحفاظ على سهولة تعديل الكميات على شاشة صغيرة. ساعد فصل تفاصيل المنتج عن البطاقة في إبقاء التصفح سريعًا وإتاحة التفاصيل عند الحاجة.

## تحسينات مقترحة

إضافة سجل للطلبات، وتوسيع قواعد التوافق، واختبار مسار المشروع من اختيار الفكرة حتى مسودة واتساب تلقائيًا.

## المطوّر والترخيص

تصميم وتطوير المهندس [محمد فائز](https://github.com/mohammed-MFSA99). لا يتضمن المستودع حاليًا رخصة مفتوحة المصدر.

</div>

---

# English

## Elektron | Electronics store in Yemen

[Live store](https://electron-stor99.vercel.app/) · [Project assistant](https://electron-stor99.vercel.app/#ai-assembler)

### Overview and goals

Suppose you want a desktop weather station but don’t know which sensors to buy. Describe your idea in Arabic or pick a starter project. Elektron suggests parts and shows compatibility notes and estimated costs in USD. The goal is to help makers spot mismatches, plan a budget and save a parts list for later.

### Screenshots

![Project assistant on desktop](docs/assistant.png)

[Home](docs/home.png) · [Mobile](docs/mobile.png) · [Product catalog](docs/catalog.png)

### Features and main views

- Search the catalog, filter by category and open a product to inspect its specifications.
- Try the weather station preset and review quantities, compatibility and cost before adding parts to the cart.
- Sign in with email or Google to save projects and reopen them from the projects drawer.
- Edit quantities and open a WhatsApp draft. The customer reviews and sends the message manually.
- Explore repair services and frequently asked questions on the home page.

### Tech stack and structure

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Motion · Swiper · Lucide · Zod · Supabase · Gemini · Vercel

```text
src/
  app/           Next.js · api/assemble · auth/callback
  components/    sections · overlays
  context/       React state
  data/          Local data
  lib/           Catalog and project logic
  types/         TypeScript
public/          Images and fonts
supabase/        schema.sql
docs/            Screenshots
```

### Requirements and installation

Use Git, npm, Node.js 20.9 or later and an account with repository access.

```sh
git clone https://github.com/mohammed-MFSA99/electron-stor99.git
cd electron-stor99
npm ci
```

For accounts and saved projects, run the [schema and seed data](supabase/schema.sql) in the SQL editor of a fresh Supabase development project. For Google sign-in, enable the provider and allow `http://localhost:3000/auth/callback` as a redirect URL.

Create `.env.local` at the project root. Set the server-only Gemini key for custom ideas. Optionally specify a model with `GEMINI_MODEL`. Keep credentials out of Git.

```dotenv
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
GEMINI_API_KEY=
```

### Running and checking the project

Run `npm run dev` and open [localhost:3000](http://localhost:3000). Run `npm run lint` for lint checks. Use `npm run build` followed by `npm start` to test the production build locally.

### Responsive design, challenges and lessons

The Arabic interface uses a right-to-left layout. The catalog shows fewer columns on phones. Fitting technical specifications alongside quantity controls made small screens crowded. Moving specifications into a separate product view kept the cards easy to scan.

### Possible improvements

Add order history, expand compatibility checks and automate testing from project selection to the WhatsApp draft.

### Author and license

Designed and developed by [Mohammed Faiz](https://github.com/mohammed-MFSA99). The repository currently includes no open-source license.

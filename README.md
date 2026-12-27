# ⚡ Elektron Store | متجر إلكترون

> **Plan an electronics project, check the parts and review the cost before ordering in Yemen.**
>
> **خطّط لمشروعك الإلكتروني، وراجع توافق القطع وتكلفتها قبل الطلب في اليمن.**

<p align="center">
  <a href="#english">English</a> · <a href="#arabic">العربية</a> · <a href="https://electron-stor99.vercel.app/">Live Demo · زيارة المتجر</a>
</p>

---

<a name="english"></a>

# 🇬🇧 English Version

## Elektron Store

### 📌 Project Overview

**Elektron** is an Arabic electronics store for students and makers in Yemen. A customer can describe a desktop weather station in everyday Arabic, even if they don’t know the names of the sensors. The project assistant suggests parts from the catalog and shows quantities, compatibility notes and estimated costs in USD.

---

### 🎯 Project Goals

* Help beginners choose parts using a project description.
* Make quantities and costs visible before checkout.
* Let customers save a project and return to it later.

---

### 🚀 Live Demo

[Browse the store](https://electron-stor99.vercel.app/) · [Try the project assistant](https://electron-stor99.vercel.app/#ai-assembler)

---

### 📸 Screenshots

| Desktop home | Project assistant |
| :---: | :---: |
| <img src="./docs/home.png" alt="Desktop home" width="440"> | <img src="./docs/assistant.png" alt="Project assistant" width="440"> |

| Mobile home | Product catalog |
| :---: | :---: |
| <img src="./docs/mobile.png" alt="Mobile home" width="205"> | <img src="./docs/catalog.png" alt="Product catalog" width="205"> |

---

### ✨ Features

#### 🔹 Catalog and project planning

* **Product search** — Filter by category and inspect each part’s specifications.
* **Project assistant** — Start with a custom idea or a preset, then review the suggested list.

#### 🔹 Accounts and ordering

* **Saved projects** — Sign in with email or Google to reopen a project from the drawer.
* **Cart** — Adjust quantities and review the total. WhatsApp opens a draft that the customer can edit and send manually.

---

### 🛠️ Tech Stack

| Area | Technologies |
| --- | --- |
| Frontend | Next.js 16, React 19, TypeScript, Tailwind CSS 4 |
| Interaction and icons | Motion, Swiper, Lucide |
| Authentication and data | Supabase Auth, PostgreSQL |
| Project suggestions and validation | Gemini, Zod |
| Development and deployment | npm, ESLint, GitHub, Vercel |

---

### 📂 Project Structure

```text
electron-stor99/
├── src/
│   ├── app/
│   │   ├── page.tsx                 # Storefront
│   │   ├── api/assemble/route.ts    # Project assistant
│   │   └── auth/callback/route.ts   # Sign-in callback
│   ├── components/
│   │   ├── layout/                  # Header and footer
│   │   ├── sections/                # Storefront sections
│   │   ├── overlays/                # Dialogs and drawers
│   │   └── icons/                   # Shared icons
│   ├── context/                     # Store and account state
│   ├── data/                        # Site content and fallback data
│   ├── lib/
│   │   ├── supabase/                # Database clients and order logging
│   │   ├── assembly-parts.ts        # Parts list logic
│   │   └── whatsapp.ts              # Order draft
│   └── types/                       # TypeScript definitions
├── public/                          # Product images, fonts and branding
├── supabase/schema.sql              # Tables and initial data
├── docs/                            # Documentation and screenshots
├── next.config.ts
├── package.json
└── README.md
```

---

### ⚙️ Requirements

Git, npm and Node.js 20.9 or later. Full functionality requires a Supabase project and a Gemini API key.

---

### 💻 Installation

```sh
git clone https://github.com/mohammed-MFSA99/electron-stor99.git
cd electron-stor99
npm ci
```

Run [schema.sql](./supabase/schema.sql) in the SQL editor of a fresh Supabase development project. Create a local file named `.env.local` in the repository root.

```dotenv
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
GEMINI_API_KEY=
```

Keep the Gemini key on the server and exclude local credentials from Git. Set `GEMINI_MODEL` only to override the default model. For Google sign-in, enable Google in Supabase and allow the following redirect URL.

```text
http://localhost:3000/auth/callback
```

---

### ▶️ Running the Project

| Command | Purpose |
| --- | --- |
| `npm run dev` | [Run locally](http://localhost:3000) |
| `npm run lint` | Check code with ESLint |
| `npm run build` | Build for production |
| `npm start` | Serve the local build |

---

### 📱 Responsive Design

The storefront uses a right-to-left layout. The catalog adjusts its column count to the screen width, and the account menu opens on tap on mobile.

---

### 🧩 Main Sections

Home · How it works · Products · Project assistant · Store benefits · Electronics repair · Weather station starter kit · FAQ

---

### 🧠 Challenges and Solutions

**Dense specifications on small screens.** Product cards show the information needed to compare parts. A separate dialog holds the detailed specifications.

---

### 🔮 Future Improvements

* Add order history to the account menu.
* Expand compatibility checks for more component combinations.
* Automate testing from project selection to the WhatsApp draft.

---

### 👨‍💻 Author

**Mohammed Faez** · [GitHub](https://github.com/mohammed-MFSA99)

---

### 📄 License

This repository does not currently include an open-source license.

---

<a name="arabic"></a>

# 🇾🇪 النسخة العربية

## متجر إلكترون

### 📌 فكرة المشروع

**إلكترون** متجر مكوّنات إلكترونية يخدم الطلاب والهواة في اليمن. مثلًا، يمكنك كتابة «أريد محطة مكتبية تعرض درجة الحرارة والرطوبة» حتى لو لم تعرف أسماء الحساسات. يقترح مساعد المشاريع قطعًا من كتالوج المتجر ويعرض الكميات وملاحظات التوافق والتكلفة التقديرية بالدولار.

---

### 🎯 أهداف المشروع

* مساعدة المبتدئ على اختيار القطع انطلاقًا من وصف فكرته.
* توضيح الكميات والتكلفة قبل الطلب.
* حفظ المشروع والعودة إليه لاحقًا لاستكماله.

---

### 🚀 المعاينة المباشرة

[تصفّح المتجر](https://electron-stor99.vercel.app/) · [جرّب مساعد المشاريع](https://electron-stor99.vercel.app/#ai-assembler)

---

### 📸 لقطات من المتجر

| الرئيسية على الكمبيوتر | مساعد المشاريع |
| :---: | :---: |
| <img src="./docs/home.png" alt="الرئيسية على الكمبيوتر" width="440"> | <img src="./docs/assistant.png" alt="مساعد المشاريع" width="440"> |

| الرئيسية على الجوال | كتالوج المنتجات |
| :---: | :---: |
| <img src="./docs/mobile.png" alt="الرئيسية على الجوال" width="205"> | <img src="./docs/catalog.png" alt="كتالوج المنتجات" width="205"> |

---

### ✨ المميزات

#### 🔹 المنتجات وتخطيط المشروع

* **البحث عن القطع** — اختر الفئة وافتح تفاصيل القطعة لمراجعة مواصفاتها.
* **مساعد المشاريع** — اكتب فكرتك أو اختر مشروعًا جاهزًا، ثم راجع قائمة القطع المقترحة.

#### 🔹 الحساب والطلب

* **المشاريع المحفوظة** — سجّل الدخول بالبريد أو بحساب Google للعودة إلى مشاريعك من الدرج.
* **السلة** — عدّل الكميات وراجع الإجمالي. يفتح واتساب مسودة يمكنك تعديلها وإرسالها بنفسك.

---

### 🛠️ التقنيات المستخدمة

| المجال | التقنيات |
| --- | --- |
| الواجهة | Next.js 16, React 19, TypeScript, Tailwind CSS 4 |
| الحركة والأيقونات | Motion, Swiper, Lucide |
| الحسابات والبيانات | Supabase Auth, PostgreSQL |
| الاقتراحات والتحقق من البيانات | Gemini, Zod |
| التطوير والنشر | npm, ESLint, GitHub, Vercel |

---

### 📂 هيكل المشروع (Project Structure)

```text
electron-stor99/
├── src/
│   ├── app/
│   │   ├── page.tsx                 # Storefront
│   │   ├── api/assemble/route.ts    # Project assistant
│   │   └── auth/callback/route.ts   # Sign-in callback
│   ├── components/
│   │   ├── layout/                  # Header and footer
│   │   ├── sections/                # Storefront sections
│   │   ├── overlays/                # Dialogs and drawers
│   │   └── icons/                   # Shared icons
│   ├── context/                     # Store and account state
│   ├── data/                        # Site content and fallback data
│   ├── lib/
│   │   ├── supabase/                # Database clients and order logging
│   │   ├── assembly-parts.ts        # Parts list logic
│   │   └── whatsapp.ts              # Order draft
│   └── types/                       # TypeScript definitions
├── public/                          # Product images, fonts and branding
├── supabase/schema.sql              # Tables and initial data
├── docs/                            # Documentation and screenshots
├── next.config.ts
├── package.json
└── README.md
```

---

### ⚙️ المتطلبات الأساسية

يتطلب التشغيل Git وnpm وNode.js بإصدار 20.9 أو أحدث. لتجربة جميع المزايا تحتاج إلى مشروع Supabase ومفتاح Gemini.

---

### 💻 خطوات التثبيت

```sh
git clone https://github.com/mohammed-MFSA99/electron-stor99.git
cd electron-stor99
npm ci
```

شغّل [ملف الجداول والبيانات الأولية](./supabase/schema.sql) في محرّر SQL بمشروع Supabase جديد للتطوير. أنشئ ملف `.env.local` في جذر المستودع.

```dotenv
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
GEMINI_API_KEY=
```

احتفظ بمفتاح Gemini على الخادم وأبقِ بيانات الاتصال المحلية خارج Git. يمكنك تخصيص النموذج عبر `GEMINI_MODEL`. لتسجيل الدخول بحساب Google، فعّل المزوّد في Supabase وأضف رابط إعادة التوجيه التالي.

```text
http://localhost:3000/auth/callback
```

---

### ▶️ تشغيل المشروع

| الأمر | الوظيفة |
| --- | --- |
| `npm run dev` | [تشغيل نسخة التطوير](http://localhost:3000) |
| `npm run lint` | فحص الكود |
| `npm run build` | بناء نسخة الإنتاج |
| `npm start` | تشغيل نسخة الإنتاج محليًا بعد البناء |

---

### 📱 التصميم المتجاوب

تعتمد الواجهة اتجاه الكتابة من اليمين إلى اليسار. يتغيّر عدد أعمدة المنتجات حسب عرض الشاشة، وتفتح قائمة الحساب باللمس على الجوال.

---

### 🧩 أقسام المتجر الرئيسية

الرئيسية · كيف يعمل إلكترون؟ · المنتجات · مساعد المشاريع · قبل أول توصيلة · صيانة الإلكترونيات · محطة الطقس المكتبية · الأسئلة الشائعة

---

### 🧠 التحديات والحلول

**ازدحام المواصفات على الجوال.** تعرض البطاقة المعلومات الأساسية للمقارنة بين القطع، وتظهر المواصفات التفصيلية في نافذة مستقلة عند الطلب.

---

### 🔮 تحسينات مقترحة

* إضافة سجل الطلبات إلى قائمة الحساب.
* توسيع فحوص التوافق لتشمل مجموعات إضافية من القطع.
* أتمتة اختبار رحلة المستخدم من اختيار المشروع إلى مسودة واتساب.

---

### 👨‍💻 المطوّر

**محمد فائز** · [GitHub](https://github.com/mohammed-MFSA99)

---

### 📄 الترخيص

لا يتضمّن المستودع حاليًا رخصة مفتوحة المصدر.

# Product Requirements Document (PRD) — Elektron (إلكترون)
**Version:** Final MVP (Next.js App Router + Supabase)  
**Context:** Tamkeen AI Hackathon (Nov 22–30, 2026)

---

## 1. Problem & Vision
- **Problem:** Engineering students and hobbyists struggle with poorly categorized local electronics stores, unclear pricing, forgotten auxiliary parts, and fear of damaging boards due to voltage mismatches or wrong wiring.
- **Solution:** **Elektron (إلكترون)** is an Arabic-first (`RTL`), responsive hybrid smart store combining an engineering-categorized component catalog priced explicitly in **USD ($)**, a **Hybrid AI Project Assembler**, one-click **WhatsApp BOM checkout**, and a lightweight **electronics maintenance** section.

## 2. Target Users & Success KPI
- **Primary User:** Beginner engineering/CS student (ages 18–24) building a lab or graduation project who needs compatible parts and clear USD budgeting before buying.
- **Secondary Users:** Robotics/innovation teams, beginner hobbyists, and household electronics owners needing reliable repair services.
- **Success KPI:** At least **3 target students** select a preset or describe a custom project, review compatible parts and USD total, and reach the pre-filled WhatsApp order draft in **under 2 minutes** without prior guidance.

## 3. Core Features & Business Rules
1. **USD Engineering Catalog (20 Core Items):**
   - Strictly scoped to **20 essential components** across **5 categories**: `"لوحات تحكم"`, `"حساسات"`, `"شاشات"`, `"مقاومات"`, and `"مصادر طاقة"`.
   - **Product Card:** 1:1 square image (with clean fallback), category badge, title, rating, 3 technical specs (voltage, interface/signal, type), explicit `USD ($)` price, and `"+ أضف للسلة"` button.
   - **Product Quick-View Modal:** Enlarged 1:1 image, 4-row technical spec table, and electrical compatibility/safety note.
2. **Hybrid AI Project Assembler (`/api/assemble`):**
   - **Verified Presets:** Instant zero-latency loading for curated starter projects, bundled with an approved **`wiring_map`**.
   - **Free-Text Prompt:** Server-side Route Handler passing the 20 catalog items as context and enforcing a **strict JSON Schema**. Must select **only** existing catalog IDs (zero hallucinated parts), clearly flag missing/unavailable parts, display a `"يحتاج إلى مراجعة"` review badge, and **never** auto-generate wiring maps for unverified free-text projects.
3. **Guest Cart & Authenticated WhatsApp Checkout (`wa.me`):**
   - Slide-over drawer from the **left** (end edge in `RTL`), persisted in `localStorage`, supporting quantity `+ / -`, USD total calculation, and `"نسخ قائمة القطع والتكلفة (BOM)"`.
   - Confirming a WhatsApp order from the cart or a project requires sign-in. After sign-in, users review the original cart or project items. Confirmation records a draft in `public.orders` with the signed-in user's ID and opens WhatsApp.
4. **Lazy Auth & Saved Projects:**
   - Guests can browse the catalog, generate AI projects, and add parts to the cart.
   - `AuthModal` (Google OAuth + Email/Password) prompts guests when they access the header Profile icon, select `"حفظ المشروع"`, or confirm a WhatsApp order. Authenticated users can save and reload project bundles via `SavedProjectsDrawer`.
5. **Simple Maintenance Section:**
   - Two-column informational showcase for home battery chargers, inverters, and electronic board repairs with direct phone numbers and a WhatsApp CTA button (no ticketing system).

## 4. Out of Scope (MVP)
- Online payment gateways and admin dashboards.
- Complex maintenance ticketing workflows.
- Auto-generated wiring diagrams for open/free-text AI prompts.

## 5. Visual Identity & Architecture
- **Typography & Tokens:** `Thmanyah Sans` (`400`, `700`), full `dir="rtl"`, `letter-spacing: 0`. Colors: `--paper: #F2EFE9`, `--canvas: #FFFFFF`, `--ink: #14213D`, `--orange: #FF6B1A`, `--rule: 1px solid #14213d31`, plus `--board` circuit background pattern. Cards: `18px` radius, `1px` border, no heavy shadows; primary buttons: `9999px` pill radius.
- **Landing Page (12 Sections):**
  1. Vertical announcement ticker
  2. Dual header: Navy (`#14213D`) global bar with ivory logo & **icon-only** actions (search, profile, cart badge) + frosted glass (`backdrop-blur`) sub-nav
  3. Two-column RTL Hero section with `hero-mockup.png`
  4. Seamless RTL vendor marquee (`Arduino, Espressif/ESP32, Raspberry Pi, STM, TI, Mean Well`, pause on hover)
  5. 3-step "How it works" section
  6. 5-category filter bar
  7. Responsive product grid (`4 -> 3 -> 2 -> 1` columns)
  8. Dark (`#14213D`) Hybrid AI Assembler section
  9. Calm starter-kit promo banner
  10. 4 value pillars + 3 student quotes
  11. Simple two-column maintenance section
  12. Collapsible 5-item FAQ + 4-column footer (navy wordmark + USD notice) + floating WhatsApp button
- **Overlays (4):** `CartDrawer` (slides from left), `ProductModal`, `AuthModal`, `SavedProjectsDrawer`.
- **Tech Stack & Supabase Schema:** Next.js (App Router) + TypeScript + Tailwind CSS v4 + Supabase (`products`, `presets`, `saved_projects` with `auth.uid() = user_id` RLS, `orders`).
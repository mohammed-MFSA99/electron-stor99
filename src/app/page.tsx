"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { X } from "lucide-react";
import VerticalTicker from "@/components/layout/VerticalTicker";
import GlobalNav from "@/components/layout/GlobalNav";
import FrostedSubNav from "@/components/layout/FrostedSubNav";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";
import HeroSection from "@/components/sections/HeroSection";
import VendorMarquee from "@/components/sections/VendorMarquee";
import HowItWorks from "@/components/sections/HowItWorks";
import PromoBanner from "@/components/sections/PromoBanner";
import FeaturesAndProof from "@/components/sections/FeaturesAndProof";
import MaintenanceSection from "@/components/sections/MaintenanceSection";
import FaqSection from "@/components/sections/FaqSection";
import { categories, kit, kitItems } from "@/data/site-content";
import { fallbackProducts } from "@/data/fallback-products";
import "./landing.css";

const cartKey = "elektron:starter-kit-count";
function subscribe(listener: () => void) {
  window.addEventListener("storage", listener);
  window.addEventListener("kit-change", listener);
  return () => {
    window.removeEventListener("storage", listener);
    window.removeEventListener("kit-change", listener);
  };
}
let memoryCount = 0;
function getCount() {
  try {
    const value = Number(localStorage.getItem(cartKey));
    return Number.isSafeInteger(value) && value > 0 ? value : 0;
  } catch { return memoryCount; }
}
function updateCount(value: number) {
  memoryCount = value;
  try { localStorage.setItem(cartKey, String(value)); } catch { /* Session-only cart. */ }
  window.dispatchEvent(new Event("kit-change"));
}

export default function Home() {
  const kits = useSyncExternalStore(subscribe, getCount, () => 0);
  const [panel, setPanel] = useState<"بحث" | "الملف الشخصي" | "السلة">("بحث");
  const [category, setCategory] = useState("");
  const [query, setQuery] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  function open(value: typeof panel) {
    setPanel(value);
    dialog.current?.showModal();
  }
  function chooseCategory(value: string) {
    setCategory(value);
    document.getElementById("catalog")?.scrollIntoView();
  }
  const results = fallbackProducts.filter(p => (p.name + " " + p.slug).toLowerCase().includes(query.trim().toLowerCase()));
  return <div id="top">
    <VerticalTicker />
    <GlobalNav count={kits * kitItems.reduce((n, item) => n + item.quantity, 0)} onCategory={chooseCategory}
      onCart={() => open("السلة")} onProfile={() => open("الملف الشخصي")} onSearch={() => open("بحث")} />
    <FrostedSubNav />
    <main>
      <HeroSection /><VendorMarquee /><HowItWorks />
      <nav className="canvas category-bar" aria-label="فئات الكتالوج"><div className="wrap chips">
        {["", ...categories].map(c => <button key={c} className="pill outline" aria-pressed={category === c} onClick={() => chooseCategory(c)}>{c || "الكل"}</button>)}
      </div></nav>
      <section className="band paper" id="catalog"><div className="wrap"><h2>{category || "كتالوج القطع"}</h2><p>قريبًا، قطع المشروع ومواصفاتها وأسعارها.</p></div></section>
      <section className="band assembler" id="ai-assembler"><div className="wrap"><h2>مساعد تجميع المشاريع</h2><p>قريبًا، اختَر حزمة أو صِف فكرتك لتراجع قطعها وتكلفتها.</p></div></section>
      <PromoBanner onAddStarterKit={() => { updateCount(getCount() + 1); open("السلة"); }} />
      <FeaturesAndProof /><MaintenanceSection /><FaqSection />
    </main>
    <Footer /><FloatingWhatsApp />
    <dialog ref={dialog} className="panel" aria-labelledby="panel-title">
      <div className="row"><h2 id="panel-title">{panel}</h2><button aria-label="إغلاق" onClick={() => dialog.current?.close()}><X /></button></div>
      {panel === "بحث" && <><input type="search" aria-label="اسم القطعة" placeholder="ابحث باسم القطعة" value={query} onChange={e => setQuery(e.target.value)} />
        <ul>{results.map(p => <li key={p.id}>{p.name} <bdi>${p.price_usd.toFixed(2)}</bdi></li>)}</ul>{!results.length && <p>ما لقينا قطعة بهذا الاسم.</p>}</>}
      {panel === "الملف الشخصي" && <p>تقدر تطلب كزائر. تسجيل الدخول لحفظ المشاريع يتوفر قريبًا.</p>}
      {panel === "السلة" && (kits ? <><h3>{kit.title}</h3><ul>{kitItems.map(i => <li key={i.product.id}>{i.product.name} × {i.quantity * kits}</li>)}</ul>
        <p>الإجمالي <bdi>${(kits * kit.price).toFixed(2)} USD</bdi></p><button className="pill outline" onClick={() => updateCount(kits - 1)}>إزالة باقة واحدة</button></> : <p>سلتك فارغة.</p>)}
    </dialog>
  </div>;
}

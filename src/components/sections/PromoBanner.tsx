"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { inView } from "motion";
import { animate } from "motion/mini";
import { ChevronDown, Cpu, Info, Monitor, ShoppingBag, SlidersHorizontal, Thermometer } from "lucide-react";
import { assemblyTotal, resolveAssemblyParts } from "@/lib/assembly-parts";
import { useStore } from "@/context/StoreContext";
import { revealSectionIntro } from "./revealSectionIntro";
import styles from "./PromoBanner.module.css";

const display = new Map([
  ["esp32-devkit-v1", { icon: Cpu, name: "لوحة ESP32", role: "معالج المشروع" }],
  ["dht22-sensor", { icon: Thermometer, name: "حساس DHT22", role: "للحرارة والرطوبة" }],
  ["oled-096-i2c", { icon: Monitor, name: "شاشة OLED", role: "لعرض القراءات" }],
  ["resistor-kit-220-10k", { icon: SlidersHorizontal, name: "طقم مقاومات", role: "لدائرة الحساس" }],
]);

export default function PromoBanner() {
  const { products, presets, addMultipleItems, setIsCartOpen } = useStore();
  const recipe = presets.find(p => p.id === "esp32-weather-station")?.items ?? [];
  const parts = resolveAssemblyParts(recipe, products);
  const available = recipe.length > 0 && parts.length === recipe.length && parts.every(item => item.product.in_stock);

  function onAddStarterKit() {
    if (!available) return;
    addMultipleItems(parts);
    setIsCartOpen(true);
  }

  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = section.current;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (!root || reduced.matches || new URLSearchParams(location.search).get("kitMotion") === "off") return;
    const animations: ReturnType<typeof animate>[] = [];
    const stop = inView(root.querySelectorAll("[data-reveal]"), el => {
      const type = el.getAttribute("data-reveal");
      if (type === "intro") {
        animations.push(...revealSectionIntro(el.children[0], el.children[1]));
      } else if (type === "screen") {
        animations.push(animate(el, { opacity: [0.92, 0] }, { delay: 0.25, duration: 1.15 }));
      } else {
        animations.push(animate(el, {
          opacity: [type === "purchase" ? 0.7 : 0, 1],
          transform: ["translateY(9px)", "translateY(0)"],
        }, { duration: 0.85, delay: Number(type) * 0.12 || 0, ease: [0.3, 0.65, 0.35, 1] }));
      }
    });
    function dispose() {
      stop();
      animations.forEach(animation => animation.cancel());
      reduced.removeEventListener("change", dispose);
    }
    reduced.addEventListener("change", dispose);
    return dispose;
  }, [parts.length]);

  const total = "$" + assemblyTotal(recipe, products).toFixed(2) + " USD";
  return (
    <section ref={section} id="starter-kit" aria-labelledby="kit-title" className={styles.kit}>
      <div className={styles.layout}>
        <div className={styles.offer}>
          <span data-reveal="0" className={styles.badge}>
            باقة البداية{available && ` · ${parts.length} مكونات متوافقة`}
          </span>
          <div data-reveal="intro">
            <h2 id="kit-title">ابنِ محطة طقس مكتبية</h2>
            <p>راقب حرارة الغرفة ورطوبتها على شاشة صغيرة.</p>
          </div>
          <div className={styles.buy} data-reveal="purchase">
            {available && <div><small>سعر الباقة</small><strong dir="ltr">{total}</strong></div>}
            <button type="button" disabled={!available} onClick={onAddStarterKit}>
              <ShoppingBag size={18} aria-hidden="true" />
              {available ? "أضف الباقة للسلة" : "الباقة غير متوفرة حاليًا"}
            </button>
          </div>
          <details>
            <summary>تفاصيل القطع والأسعار <ChevronDown size={16} aria-hidden="true" /></summary>
            <ul>
              {parts.map(({ product, quantity }) => (
                <li key={product.id}>
                  <bdi>{product.name}</bdi>
                  {product.in_stock ? <bdi dir="ltr">{quantity} × ${product.price_usd.toFixed(2)}</bdi> : <span>غير متوفر</span>}
                </li>
              ))}
              {available && <li>الإجمالي <bdi dir="ltr">{total}</bdi></li>}
              {!recipe.length && <li>تفاصيل الباقة غير متاحة حاليًا.</li>}
              {parts.length < recipe.length && <li>بعض القطع غير مدرجة في الكتالوج.</li>}
            </ul>
          </details>
          <p className={styles.note}><Info size={18} aria-hidden="true" />تحتاج أيضًا إلى لوحة تجارب وأسلاك توصيل وكابل بيانات، تُباع منفصلة.</p>
        </div>
        <figure className={styles.station}>
          <div>
            <Image src="/weather-station-demo.png" width={1254} height={1254} sizes="(max-width: 680px) 94vw, 650px" alt="تصوّر لمحطة طقس تعرض درجة الحرارة والرطوبة" />
            <span data-reveal="screen" aria-hidden="true" />
          </div>
          <figcaption>تصوّر توضيحي للمشروع بعد التركيب</figcaption>
        </figure>
        <ul className={styles.parts}>
          {parts.map(({ product, role }, index) => {
            const item = display.get(product.id);
            const Icon = item?.icon ?? Cpu;
            return (
              <li key={product.id} data-reveal={index}>
                <Icon size={27} aria-hidden="true" />
                <div><b>{item?.name ?? product.name}</b><small>{item?.role ?? role}</small></div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

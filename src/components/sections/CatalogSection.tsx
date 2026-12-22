import { useEffect, useRef, useState, useSyncExternalStore, type Ref } from "react";
import { AnimatePresence, LayoutGroup, motion, useIsPresent } from "motion/react";
import { animate } from "motion/mini";
import type { Product } from "@/types/elektron";
import { Search, X } from "lucide-react";
import { categories } from "@/data/site-content";

import { useStore } from "@/context/StoreContext";
import ProductCard from "./ProductCard";

const CATALOG_MOTION = true;
const ease = [0.22, 0.75, 0.28, 1] as const;

function subscribe(update: () => void) {
  const media = [matchMedia("(prefers-reduced-motion: reduce)"), matchMedia("(max-width: 800px)")];
  media.forEach(m => m.addEventListener("change", update));
  return () => media.forEach(m => m.removeEventListener("change", update));
}

function motionMode() {
  if (!CATALOG_MOTION || new URLSearchParams(location.search).get("catalogMotion") === "off"
    || matchMedia("(prefers-reduced-motion: reduce)").matches) return "off";
  return matchMedia("(max-width: 800px)").matches ? "compact" : "wide";
}

// Forward the grid element to popLayout so exiting items leave the flow immediately.
function CatalogItem({ product, speed, ref }: {
  product: Product;
  speed: number;
  ref?: Ref<HTMLDivElement>;
}) {
  const present = useIsPresent();
  const [near, setNear] = useState(false);
  return (
    <motion.div ref={ref} data-item="" className="min-w-0" inert={!present}
      layout={speed && near ? "position" : false}
      viewport={{ margin: "60px" }}
      onViewportEnter={speed ? () => setNear(true) : undefined}
      onViewportLeave={speed ? () => setNear(false) : undefined}
      initial={speed ? { opacity: 0, y: 6 } : false}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: Math.min(speed / 2, 0.12) } }}
      transition={{ duration: speed, ease }}>
      <ProductCard product={product} />
    </motion.div>
  );
}

function resultLabel(count: number) {
  if (count === 0) return "لا نتائج";
  if (count === 1) return "نتيجة واحدة";
  if (count === 2) return "نتيجتان";
  return `${count} ${count % 100 >= 3 && count % 100 <= 10 ? "نتائج" : "نتيجة"}`;
}

export default function CatalogSection() {
  const search = useRef<HTMLInputElement>(null);
  const { products: catalog, activeCategory, setActiveCategory, searchQuery, setSearchQuery } = useStore();
  const query = searchQuery.trim().toLowerCase();
  const products = catalog.filter(product =>
    (activeCategory === "الكل" || product.category === activeCategory) &&
    [product.name, product.slug, product.category].some(field => field.toLowerCase().includes(query))
  );
  const mode = useSyncExternalStore(subscribe, motionMode, () => "off");
  const enabled = mode !== "off";
  const compact = mode === "compact";
  const [slideGroup, setSlideGroup] = useState(0);
  const lastSelection = useRef(-Infinity);

  function selectCategory(category: typeof activeCategory, now: number, button?: HTMLButtonElement) {
    if (category === activeCategory) return;
    const previous = button?.parentElement?.querySelector<HTMLButtonElement>('[aria-pressed="true"]');
    const adjacent = previous && button && previous.offsetTop === button.offsetTop &&
      (previous.nextElementSibling === button || previous.previousElementSibling === button);
    // Break the shared layout animation for long jumps and interrupted slides.
    if (!adjacent || now - lastSelection.current < 320) setSlideGroup(group => group + 1);
    lastSelection.current = now;
    setActiveCategory(category);
  }
  const section = useRef<HTMLElement>(null);
  const typing = Boolean(query);
  const speed = !enabled ? 0 : typing ? 0.12 : compact ? 0.25 : 0.35;

  useEffect(() => {
    if (!enabled) return;
    // Never hide server-rendered content or replay an entrance after hydration.
    const effects = new Set<ReturnType<typeof animate>>();
    const observer = new IntersectionObserver(entries => {
      let i = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        const card = entry.target.matches("article");
        const delay = Math.min(i++, 4) * 0.04;
        const effect = animate(entry.target as HTMLElement, {
          opacity: [0.55, 1],
          transform: ["translateY(8px)", "none"],
        }, { duration: card ? 0.32 : 0.44, delay, ease });
        effects.add(effect);
        effect.then(() => effects.delete(effect));
      }
    });
    section.current!.querySelectorAll<HTMLElement>(".catalog-tools, .category-bar button, [data-item] article")
      .forEach(el => {
        if (el.getBoundingClientRect().top >= innerHeight) observer.observe(el);
      });
    return () => {
      observer.disconnect();
      effects.forEach(effect => effect.cancel());
    };
  }, [enabled]);

  return <section ref={section} data-animated={enabled || undefined} id="catalog" aria-labelledby="catalog-title">
    <div className="band paper"><div className="wrap">
      <div className="catalog-tools">
        <div className="flex items-center gap-3">
          <h2 id="catalog-title">المنتجات</h2>
          <p className="result-count" role="status"><motion.span key={products.length} className="block"
            initial={enabled ? { opacity: 0.45, y: 4 } : false} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: enabled ? 0.16 : 0 }}>{resultLabel(products.length)}</motion.span></p>
        </div>
        <div className="catalog-search">
          <Search size={18} aria-hidden="true" className="shrink-0 text-[#14213D]/60" />
          <input
            ref={search}
            id="catalog-search"
            type="search"
            autoComplete="off"
            aria-label="البحث في الكتالوج"
            placeholder="ابحث باسم القطعة أو الموديل"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="min-w-0 flex-1 [&::-webkit-search-cancel-button]:appearance-none bg-transparent text-base placeholder:text-[#586174] focus:outline-none"
          />
          {searchQuery && (
            <motion.button
              initial={enabled ? { opacity: 0, scale: 0.85 } : false}
              animate={{ opacity: 1, scale: 1 }} transition={{ duration: enabled ? 0.15 : 0 }}
              type="button"
              aria-label="مسح البحث"
              onClick={() => { setSearchQuery(""); search.current?.focus(); }}
              className="shrink-0 size-11 grid place-items-center transition-colors duration-200 hover:bg-[#14213D]/10"
            >
              <X size={18} aria-hidden="true" />
            </motion.button>
          )}
        </div>
      </div>
      <LayoutGroup id="catalog-categories">
        <div className="category-bar" role="group" aria-label="تصنيفات المنتجات">
          {(["الكل", ...categories] as const).map(category => (
            <button key={category} type="button" aria-pressed={activeCategory === category}
              onClick={event => selectCategory(category, event.timeStamp, event.currentTarget)}>
              {enabled && activeCategory === category && (
                <motion.span aria-hidden="true" className="category-fill"
                  layoutId={`selection-${slideGroup}`}
                  initial={false} transition={{ duration: compact ? 0.26 : 0.32, ease }}
                  style={{ borderRadius: "var(--control-radius)" }} />
              )}
              {category}
            </button>
          ))}
        </div>
      </LayoutGroup>
      <div className="relative grid gap-4 grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <AnimatePresence initial={false} mode="popLayout" anchorX="right">
          {products.map(product => (
            <CatalogItem key={product.id} product={product} speed={speed} />
          ))}
        </AnimatePresence>
      </div>
      {!products.length && <motion.p initial={enabled ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={{ duration: enabled ? 0.2 : 0 }}>ما لقينا قطعًا مطابقة. جرّب اسمًا آخر أو اختر فئة مختلفة. <button className="pill outline" onClick={event => { setSearchQuery(""); selectCategory("الكل", event.timeStamp); }}>مسح الفلاتر</button></motion.p>}
    </div></div>
  </section>;
}

import { Search } from "lucide-react";
import { categories } from "@/data/site-content";

import { useStore } from "@/context/StoreContext";
import ProductCard from "./ProductCard";

export default function CatalogSection() {
  const { products: catalog, activeCategory, setActiveCategory, searchQuery, setSearchQuery } = useStore();
  const query = searchQuery.trim().toLowerCase();
  const products = catalog.filter(product =>
    (activeCategory === "الكل" || product.category === activeCategory) &&
    [product.name, product.slug, product.category].some(field => field.toLowerCase().includes(query))
  );
  return <section id="catalog" aria-labelledby="catalog-title">
    <div className="band paper"><div className="wrap">
      <div className="catalog-tools"><h2 id="catalog-title">المنتجات</h2>
        <div className="relative flex items-center w-full max-w-md h-11 rounded-full border border-[#14213D]/30 bg-white px-4 gap-2.5 transition-colors focus-within:border-[#14213D] focus-within:ring-2 focus-within:ring-[#14213D]/15">
          <Search size={18} aria-hidden="true" className="shrink-0 text-[#14213D]/60" />
          <input
            id="catalog-search"
            type="search"
            autoComplete="off"
            aria-label="البحث في الكتالوج"
            placeholder="اسم القطعة أو الموديل، مثل ESP32"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full flex-1 min-w-0 appearance-none [&::-webkit-search-cancel-button]:appearance-none border-0 bg-transparent p-0 text-sm text-[#14213D] placeholder:text-[#14213D]/50 shadow-none rounded-none focus:outline-none focus:ring-0"
          />
          {searchQuery && (
            <button
              type="button"
              aria-label="مسح البحث"
              onClick={() => setSearchQuery("")}
              className="shrink-0 w-7 h-7 grid place-items-center rounded-full text-[#14213D]/60 hover:text-[#14213D] hover:bg-[#14213D]/10 transition-colors"
            >
              ×
            </button>
          )}
        </div>
      </div>
          <div className="category-bar"><div className="chips">
      {(["الكل", ...categories] as const).map(c => <button key={c} className="pill outline"
        aria-pressed={activeCategory === c} onClick={() => setActiveCategory(c)}>{c}</button>)}
    </div></div>
      <p className="result-count" aria-live="polite">{products.length} نتيجة</p>
      <div className="grid gap-4 grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map(product => <ProductCard key={product.id} product={product} />)}
      </div>
      {!products.length && <p>ما لقينا قطعًا مطابقة. جرّب اسمًا آخر أو اختر فئة مختلفة. <button className="pill outline" onClick={() => { setSearchQuery(""); setActiveCategory("الكل"); }}>مسح الفلاتر</button></p>}
    </div></div>
  </section>;
}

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
        <div className="search-box"><Search size={18} aria-hidden="true" /><input id="catalog-search" type="search" aria-label="البحث في الكتالوج" placeholder="اسم القطعة أو الموديل، مثل ESP32"
          value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />{searchQuery && <button aria-label="مسح البحث" onClick={() => setSearchQuery("")}>×</button>}</div></div>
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

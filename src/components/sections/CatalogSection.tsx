import { categories } from "@/data/site-content";
import { fallbackProducts } from "@/data/fallback-products";
import { useStore } from "@/context/StoreContext";
import ProductCard from "./ProductCard";

export default function CatalogSection() {
  const { activeCategory, setActiveCategory, searchQuery, setSearchQuery } = useStore();
  const query = searchQuery.trim().toLowerCase();
  const products = fallbackProducts.filter(product =>
    (activeCategory === "الكل" || product.category === activeCategory) &&
    [product.name, product.slug, product.category].some(field => field.toLowerCase().includes(query))
  );
  return <section id="catalog" aria-labelledby="catalog-title">
    <div className="canvas category-bar"><div className="wrap chips">
      {(["الكل", ...categories] as const).map(c => <button key={c} className="pill outline"
        aria-pressed={activeCategory === c} onClick={() => setActiveCategory(c)}>{c}</button>)}
    </div></div>
    <div className="band paper"><div className="wrap">
      <div className="catalog-tools"><h2 id="catalog-title">كتالوج القطع</h2>
        <input id="catalog-search" type="search" aria-label="البحث في الكتالوج" placeholder="ابحث باسم القطعة أو الموديل"
          value={searchQuery} onChange={e => setSearchQuery(e.target.value)} /></div>
      <p className="result-count" aria-live="polite">{products.length} نتيجة</p>
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map(product => <ProductCard key={product.id} product={product} />)}
      </div>
      {!products.length && <p>ما لقينا قطعًا مطابقة. جرّب اسمًا آخر أو اختر فئة مختلفة.</p>}
    </div></div>
  </section>;
}

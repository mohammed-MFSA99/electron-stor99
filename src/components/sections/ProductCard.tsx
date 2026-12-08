import { Star } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { usd } from "@/lib/whatsapp";
import type { Product } from "@/types/elektron";
import ProductVisual from "./ProductVisual";

export const specRows = [
  ["voltage", "الجهد"], ["interface", "الواجهة"], ["type", "النوع"], ["extra_detail", "تفصيل إضافي"],
] as const;

export default function ProductCard({ product }: { product: Product }) {
  const { addItem, setSelectedProduct } = useStore();
  return <article className="product-card">
    <button className="product-preview" aria-label={"عرض تفاصيل " + product.name} onClick={() => setSelectedProduct(product)}>
      <ProductVisual product={product} />
    </button>
    <div className="product-info">
      <div className="row"><span className="category-tag">{product.category}</span><span className="rating" aria-label={`التقييم ${product.rating} من 5`}><Star size={14} />{product.rating}</span></div>
      <h3><button onClick={() => setSelectedProduct(product)}>{product.name}</button></h3>
      <dl>{specRows.slice(0, 3).map(([key, label]) => <div key={key}><dt>{label}</dt><dd>{product.specs[key]}</dd></div>)}</dl>
      <div className="purchase"><strong dir="ltr">{usd(product.price_usd)}</strong>
        <button className="pill primary" disabled={!product.in_stock} onClick={() => addItem(product)}>
          {product.in_stock ? "+ أضف للسلة" : "غير متوفر"}
        </button></div>
    </div>
  </article>;
}

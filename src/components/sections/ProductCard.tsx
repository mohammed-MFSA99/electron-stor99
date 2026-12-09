import { useEffect, useRef, useState } from "react";
import { useStore } from "@/context/StoreContext";
import { usd } from "@/lib/whatsapp";
import type { Product } from "@/types/elektron";
import ProductVisual from "./ProductVisual";

export const specRows = [
  ["voltage", "الجهد"], ["interface", "الواجهة"], ["type", "النوع"], ["extra_detail", "تفصيل إضافي"],
] as const;

export default function ProductCard({ product }: { product: Product }) {
  const { addItem, setSelectedProduct } = useStore();
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  function add() {
    addItem(product);
    setAdded(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1400);
  }
  return <article className="product-card">
    <button className="product-preview" aria-label={"عرض تفاصيل " + product.name} onClick={() => setSelectedProduct(product)}>
      <ProductVisual product={product} />
    </button>
    <div className="product-info">
      <h3><button onClick={() => setSelectedProduct(product)}>{product.name}</button></h3>
      <div className="purchase"><strong dir="ltr">{usd(product.price_usd)}</strong>
        <button className="pill primary" disabled={!product.in_stock} onClick={add} aria-live="polite">
          {product.in_stock ? (added ? "✓ أُضيف للسلة" : "+ أضف للسلة") : "غير متوفر"}
        </button></div>
    </div>
  </article>;
}

import { useStore } from "@/context/StoreContext";
import { usd } from "@/lib/whatsapp";
import { specRows } from "../sections/ProductCard";
import ProductVisual from "../sections/ProductVisual";
import StoreDialog from "./StoreDialog";

export default function ProductModal() {
  const { selectedProduct: product, setSelectedProduct, addItem, setIsCartOpen } = useStore();
  if (!product) return null;
  return <StoreDialog title={product.name} onDismiss={() => setSelectedProduct(null)} className="product-modal">
    <div className="quick-view"><ProductVisual product={product} /><div>
      <table aria-label="المواصفات الهندسية"><tbody>{specRows.map(([key, label]) =>
        <tr key={key}><th scope="row">{label}</th><td>{product.specs[key]}</td></tr>)}</tbody></table>
      <aside className="safety"><strong>التوافق والسلامة</strong><p>{product.safety_note}</p></aside>
      <div className="purchase"><strong dir="ltr">{usd(product.price_usd)}</strong>
        <button className="pill primary" disabled={!product.in_stock} onClick={() => {
          addItem(product); setSelectedProduct(null); setIsCartOpen(true);
        }}>{product.in_stock ? "+ أضف للسلة" : "غير متوفر"}</button></div>
    </div></div>
  </StoreDialog>;
}

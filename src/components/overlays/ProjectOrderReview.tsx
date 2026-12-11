import { useStore } from "@/context/StoreContext";
import { usd } from "@/lib/whatsapp";
import StoreDialog from "./StoreDialog";
import WhatsAppOrderButton from "./WhatsAppOrderButton";

export default function ProjectOrderReview() {
  const { readyOrder, clearOrderReview, projectReviewItems, projectReviewTotal } = useStore();
  if (readyOrder?.source !== "project") return null;
  return <StoreDialog title={readyOrder.title || "مراجعة طلب المشروع"} onDismiss={clearOrderReview}>
    {projectReviewItems.length ? <>
      <p className="account-note" role="status">تم تسجيل الدخول. راجع قطع المشروع المتوفرة ثم افتح مسودة واتساب.</p>
      <ul className="cart-lines">{projectReviewItems.map(({ product, quantity }) =>
        <li key={product.id}>{product.name} · <bdi>{quantity} × {usd(product.price_usd)}</bdi></li>)}</ul>
      <div className="cart-checkout">
        <div className="row"><strong>إجمالي المشروع</strong><bdi>{usd(projectReviewTotal)}</bdi></div>
        <WhatsAppOrderButton intent={readyOrder} label="افتح مسودة واتساب" className="pill primary" />
      </div>
    </> : <p role="status">قطع هذا المشروع غير متوفرة حاليًا.</p>}
  </StoreDialog>;
}

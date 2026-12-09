import { useState } from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { buildWhatsAppOrderUrl, formatBomText, usd } from "@/lib/whatsapp";
import StoreDialog from "./StoreDialog";
import { logOrderDraft } from "@/lib/supabase/log-order";
import BankTransferStrip from "@/components/layout/BankTransferStrip";

export default function CartDrawer() {
  const { items, totalUsd, setIsCartOpen, removeItem, updateQuantity } = useStore();
  const [feedback, setFeedback] = useState("");
  async function copyBom() {
    try {
      await navigator.clipboard.writeText(formatBomText(items, totalUsd));
      setFeedback("تم نسخ قائمة القطع والتكلفة.");
    } catch { setFeedback("تعذّر النسخ. يمكنك نسخ القائمة من مسودة واتساب."); }
  }
  return <StoreDialog title="سلة القطع" className="cart-drawer" onDismiss={() => setIsCartOpen(false)}>
    {items.length ? <>
      <ul className="cart-lines">{items.map(({ product, quantity }) => <li key={product.id}>
        <h3>{product.name}</h3><p>سعر القطعة <bdi>{usd(product.price_usd)}</bdi></p>
        <div className="row"><div className="qty">
          <button aria-label={"زيادة كمية " + product.name} onClick={() => updateQuantity(product.id, quantity + 1)}><Plus /></button>
          <span>{quantity}</span>
          <button aria-label={"تقليل كمية " + product.name} onClick={() => updateQuantity(product.id, quantity - 1)}><Minus /></button>
          <button aria-label={"إزالة " + product.name} onClick={() => removeItem(product.id)}><Trash2 /></button>
        </div><strong dir="ltr">{usd(quantity * product.price_usd)}</strong></div>
      </li>)}</ul>
      <div className="cart-checkout"><div className="row"><strong>الإجمالي</strong><strong dir="ltr">{usd(totalUsd)}</strong></div>
        <button className="pill outline" onClick={copyBom}>نسخ قائمة القطع والتكلفة (BOM)</button>
        <span role="status">{feedback}</span>
        <BankTransferStrip compact />
        <a className="pill primary" target="_blank" rel="noopener noreferrer"
          onClick={() => { void logOrderDraft(items, totalUsd).catch(() => setFeedback("تعذّر تسجيل المسودة لدى المتجر. أكّد طلبك في واتساب.")); }}
          href={buildWhatsAppOrderUrl(items, totalUsd)}>تأكيد الطلب عبر واتساب</a>
      </div></> : <p>سلتك فارغة. تصفّح الكتالوج وأضف أول قطعة لمشروعك.</p>}
  </StoreDialog>;
}

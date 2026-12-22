import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { CircuitBoard, MessageCircle, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { usd } from "@/lib/whatsapp";
import type { CartItem } from "@/types/elektron";
import StoreDrawer, { DrawerEmpty } from "./StoreDrawer";
import WhatsAppOrderButton from "./WhatsAppOrderButton";

function Thumbnail({ src }: { src: string }) {
  const [failed, setFailed] = useState(false);
  return <div className="drawer-thumb">{src && !failed ?
    <Image src={src} alt="" width={72} height={72} unoptimized={!src.startsWith("/")} onError={() => setFailed(true)} />
    : <CircuitBoard />}</div>;
}

export default function CartDrawer() {
  const { items, totalCount, totalUsd, setIsCartOpen, removeItem, addMultipleItems,
    updateQuantity, readyOrder, clearOrderReview } = useStore();
  const [removed, setRemoved] = useState<CartItem | null>(null);
  const reduce = useReducedMotion();
  function dismiss() { clearOrderReview(); setIsCartOpen(false); }
  return <StoreDrawer title="سلة القطع" count={totalCount} onDismiss={dismiss}
    footer={(removed || items.length > 0) && <div className="drawer-checkout">
      {removed && <div className="drawer-pair" role="status">
        <span>تمت إزالة {removed.product.name}</span>
        <button onClick={() => { addMultipleItems([removed]); setRemoved(null); }}>تراجع</button>
      </div>}
      {items.length > 0 && <>
        <div className="drawer-pair"><strong>الإجمالي</strong><strong dir="ltr">{usd(totalUsd)}</strong></div>
        <WhatsAppOrderButton className="drawer-action" icon={<MessageCircle />} label="تأكيد الطلب عبر واتساب" intent={{ source: "cart" }} />
      </>}
    </div>}>
    {readyOrder?.source === "cart" && items.length > 0 && <p className="account-note" role="status">
      تم تسجيل الدخول بنجاح، يمكنك الآن تأكيد طلبك عبر واتساب.
    </p>}
    {items.length ? <ul>{items.map(item => {
      const { product, quantity } = item;
      return <li key={product.id} className="drawer-line">
        <Thumbnail src={product.image_url} />
        <div><h3>{product.name}</h3><p><bdi>{usd(product.price_usd)}</bdi> للقطعة</p></div>
        <strong dir="ltr">{usd(quantity * product.price_usd)}</strong>
        <div className="drawer-stepper">
          <button aria-label={"زيادة كمية " + product.name} onClick={() => updateQuantity(product.id, quantity + 1)}><Plus /></button>
          <output><motion.span key={quantity} initial={reduce ? false : { opacity: .45, y: 3 }}
            animate={{ opacity: 1, y: 0 }} transition={{ duration: .16 }}>{quantity}</motion.span></output>
          <button disabled={quantity === 1} aria-label={"تقليل كمية " + product.name} onClick={() => updateQuantity(product.id, quantity - 1)}><Minus /></button>
        </div>
        <button className="drawer-icon danger" aria-label={"إزالة " + product.name}
          onClick={() => { setRemoved(item); removeItem(product.id); }}><Trash2 /></button>
      </li>;
    })}</ul> : <DrawerEmpty icon={<ShoppingBag />} title="سلتك فارغة" description="اختر أول قطعة لمشروعك من المنتجات."
      target="catalog" label="تصفّح المنتجات" dismiss={dismiss} />}
  </StoreDrawer>;
}

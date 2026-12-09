import { useEffect, useRef, useState } from "react";
import { useStore } from "@/context/StoreContext";
import { logOrderDraft } from "@/lib/supabase/log-order";
import { assemblyTotal, resolveAssemblyParts } from "@/lib/assembly-parts";
import { buildWhatsAppOrderUrl, formatBomText, usd } from "@/lib/whatsapp";
import type { AssemblerResponse } from "@/types/elektron";

export default function AssemblyResult({ result, prompt }: { result: AssemblerResponse; prompt: string }) {
  const { products, addMultipleItems, setIsCartOpen, requestProjectSave } = useStore();
  const [feedback, setFeedback] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { heading.current?.focus(); }, [result]);
  const parts = resolveAssemblyParts(result.items, products);
  const totalUsd = assemblyTotal(result.items, products);
  const available = parts.filter(item => item.product.in_stock);
  const unavailable = parts.filter(item => !item.product.in_stock);
  const partName = (id: string) => products.find(product => product.id === id)?.name ?? id;

  async function copyBom() {
    try {
      await navigator.clipboard.writeText(formatBomText(available, totalUsd));
      setFeedback("تم نسخ قائمة القطع المتوفرة وتكلفتها.");
    } catch { setFeedback("تعذّر النسخ. يمكنك فتح المسودة في واتساب."); }
  }

  return <article className="assembly-result" aria-label="نتيجة تجميع المشروع">
    <header>
      <span className={result.is_verified_preset ? "verified-status" : "review-status"}>
        {result.is_verified_preset ? "حزمة مراجعة ومعتمدة" : "يحتاج إلى مراجعة"}
      </span>
      <h3 ref={heading} tabIndex={-1}>{result.title}</h3><p>{result.summary}</p>
    </header>
    {result.clarification_question && <aside className="assembly-note"><strong>نحتاج توضيحًا</strong>
      <p>{result.clarification_question}</p><small>أضف التفاصيل إلى وصف المشروع وأعد التجميع.</small></aside>}
    <h4>القطع المتوفرة</h4>
    {available.length ? <ul className="assembly-parts">{available.map(({product, quantity, role}) =>
      <li key={product.id}><div><strong>{product.name}</strong><p>{role}</p></div>
        <div><bdi>{quantity} × {usd(product.price_usd)}</bdi><strong><bdi>{usd(quantity * product.price_usd)}</bdi></strong></div>
      </li>)}</ul> : <p>لا توجد قطع متوفرة في هذه القائمة.</p>}
    <div className="assembly-total"><strong>إجمالي القطع المتوفرة</strong><b dir="ltr">{usd(totalUsd)}</b></div>
    {unavailable.length > 0 && <aside className="assembly-note"><strong>نفدت من المخزون</strong>
      {unavailable.map(({product, quantity}) => <p key={product.id}>{product.name} × {quantity}</p>)}</aside>}
    {result.special_items.length > 0 && <aside className="assembly-note"><strong>غير متوفر في الكتالوج — طلب خاص</strong>
      <ul>{result.special_items.map((item, index) => <li key={index}>{item.name} · {item.reason}</li>)}</ul></aside>}
    {result.is_verified_preset && result.wiring_map.length > 0 && <section aria-label="خريطة التوصيل المعتمدة">
      <h4>خريطة التوصيل المعتمدة</h4><ol className="wiring-list">{result.wiring_map.map((wire, i) =>
        <li key={i}><span>من {partName(wire.from_part)} <bdi>{wire.from_pin}</bdi></span>
          <span>إلى {partName(wire.to_part)} <bdi>{wire.to_pin}</bdi></span>
          {wire.note && <small>{wire.note}</small>}</li>)}</ol></section>}
    {!result.is_verified_preset && <p className="wiring-policy">لحماية لوحتك، نعرض مخطط التوصيل فقط للحزم التي راجعها الفريق.</p>}
    <aside className="assembly-note"><strong>تنبيه السلامة</strong><p>{result.safety_warning}</p></aside>
    <div className="assembly-actions">
      <button className="pill primary" disabled={!available.length} onClick={() => { addMultipleItems(available); setIsCartOpen(true); }}>أضف القطع المتوفرة للسلة</button>
      <button className="pill outline" disabled={!available.length} onClick={copyBom}>نسخ قائمة القطع (BOM)</button>
      {available.length > 0 && <a className="pill outline" onClick={() => { void logOrderDraft(available, totalUsd).catch(() => setFeedback("تعذّر تسجيل المسودة. أكّد طلبك في واتساب.")); }} href={buildWhatsAppOrderUrl(available, totalUsd)} target="_blank" rel="noopener noreferrer">افتح مسودة واتساب</a>}
      <button className="pill outline" onClick={() => requestProjectSave(prompt, { ...result, total_usd: totalUsd })}>حفظ المشروع</button>
    </div>
    <p role="status">{feedback}</p>
  </article>;
}

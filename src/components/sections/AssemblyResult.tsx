import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Bookmark, Check, Copy, ShoppingBag, X } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { useStore } from "@/context/StoreContext";
import WhatsAppOrderButton from "@/components/overlays/WhatsAppOrderButton";
import { assemblyTotal, resolveAssemblyParts } from "@/lib/assembly-parts";
import { formatBomText, usd } from "@/lib/whatsapp";
import type { AssemblerResponse } from "@/types/elektron";

function PartThumb({ src }: { src: string }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return null;
  return (
    <Image
      src={src}
      alt=""
      width={44}
      height={44}
      unoptimized
      onError={() => setFailed(true)}
      className="w-11 h-11 rounded-xl border border-[#14213D]/10 bg-white object-contain p-1 shrink-0"
    />
  );
}

export default function AssemblyResult({ result, prompt, onClose }: { result: AssemblerResponse; prompt: string; onClose?: () => void }) {
  const { products, addMultipleItems, setIsCartOpen, requestProjectSave } = useStore();
  const [feedback, setFeedback] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { heading.current?.focus(); }, [result]);
  const parts = resolveAssemblyParts(result.items, products);
  const totalUsd = assemblyTotal(result.items, products);
  const available = parts.filter(item => item.product.in_stock);
  const unavailable = parts.filter(item => !item.product.in_stock);
  const partName = (id: string) => products.find(product => product.id === id)?.name ?? id;
  const isCopied = feedback === "تم نسخ قائمة القطع المتوفرة وتكلفتها.";
  const secondaryActionClass =
    "inline-flex items-center justify-center gap-2 min-h-[46px] px-[22px] py-2 rounded-[var(--control-radius)] bg-white border-2 border-[#14213D] [&>span]:relative [&>span]:top-px text-[#14213D] text-sm font-bold transition-colors duration-200 hover:bg-[#14213D] hover:border-[#14213D] hover:text-[#F2EFE9] active:bg-[#14213D] active:border-[#14213D] active:text-[#F2EFE9] disabled:opacity-50 disabled:cursor-not-allowed";

  async function copyBom() {
    try {
      await navigator.clipboard.writeText(formatBomText(available, totalUsd));
      setFeedback("تم نسخ قائمة القطع المتوفرة وتكلفتها.");
    } catch { setFeedback("تعذّر النسخ. يمكنك فتح المسودة في واتساب."); }
  }

  return (
    <article className="assembly-result rounded-3xl! shadow-xl" aria-label="نتيجة تجميع المشروع">
      <header className="bg-[#FAF8F5] border-b border-[#14213D]/10 px-6 sm:px-8 py-6 rounded-t-3xl">
        <div className="flex items-start justify-between gap-4">
          <span className={result.is_verified_preset ? "verified-status" : "review-status"}>
            {result.is_verified_preset ? "حزمة مراجعة ومعتمدة" : "يحتاج إلى مراجعة"}
          </span>
          {onClose && (
            <button
              type="button"
              aria-label="إغلاق نتيجة التجميع"
              onClick={onClose}
              className="w-11 h-11 -m-2 shrink-0 rounded-full bg-transparent border-0 text-[#14213D]/70 flex items-center justify-center transition-colors duration-200 hover:bg-[#FEE2E2] hover:text-[#DC2626] active:bg-[#FEE2E2] active:text-[#DC2626]"
            >
              <X size={20} aria-hidden="true" />
            </button>
          )}
        </div>
        <h3 ref={heading} tabIndex={-1} className="mt-3 mb-1.5 text-[#14213D]">
          {result.title}
        </h3>
        <p className="text-[#14213D]/80 m-0">{result.summary}</p>
      </header>

      <div className="p-6 sm:p-8">
        {result.clarification_question && (
          <aside className="assembly-note">
            <strong>نحتاج توضيحًا</strong>
            <p>{result.clarification_question}</p>
            <small>أضف التفاصيل إلى وصف المشروع وأعد التجميع.</small>
          </aside>
        )}

        <h4 className="mt-0!">القطع المتوفرة</h4>
        {available.length ? (
          <ul className="divide-y divide-[#14213D]/10">
            {available.map(({ product, quantity, role }) => (
              <li key={product.id} className="flex items-center justify-between gap-3 flex-wrap py-3">
                <div className="flex items-center gap-3 min-w-0">
                  <PartThumb src={product.image_url} />
                  <div className="min-w-0">
                    <strong className="block text-sm sm:text-base font-bold text-[#14213D]">
                      {product.name}
                    </strong>
                    <p className="text-xs sm:text-sm text-[#14213D]/75 m-0">{role}</p>
                  </div>
                </div>
                <div className="text-end shrink-0">
                  <bdi className="block text-xs sm:text-sm text-[#14213D]/70">
                    {quantity} × {usd(product.price_usd)}
                  </bdi>
                  <strong className="text-sm sm:text-base font-bold text-[#14213D]">
                    <bdi>{usd(quantity * product.price_usd)}</bdi>
                  </strong>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p>لا توجد قطع متوفرة في هذه القائمة.</p>
        )}

        <div className="assembly-total border-t border-[#14213D]/15 mt-2 pt-3">
          <div className="flex items-center gap-2.5 flex-wrap">
            <strong>إجمالي القطع المتوفرة</strong>
            <span className="inline-flex items-center rounded-full bg-[#F2EFE9] border border-[#14213D]/10 px-2.5 py-0.5 text-xs font-semibold text-[#14213D]">
              {available.length} قطع
            </span>
          </div>
          <b dir="ltr">{usd(totalUsd)}</b>
        </div>

        {unavailable.length > 0 && (
          <aside className="assembly-note">
            <strong>نفدت من المخزون</strong>
            {unavailable.map(({ product, quantity }) => (
              <p key={product.id}>
                {product.name} × {quantity}
              </p>
            ))}
          </aside>
        )}

        {result.special_items.length > 0 && <aside className="assembly-note"><strong>غير متوفر في الكتالوج — طلب خاص</strong>
          <ul>{result.special_items.map((item, index) => <li key={index}>{item.name} · {item.reason}</li>)}</ul></aside>}

        {result.is_verified_preset && result.wiring_map.length > 0 && (
          <section aria-label="خريطة التوصيل المعتمدة">
            <h4>خريطة التوصيل المعتمدة</h4>
            <ol className="grid gap-2 list-none p-0 m-0">
              {result.wiring_map.map((wire, i) => (
                <li
                  key={i}
                  className="rounded-xl bg-[#FAF8F5]/75 border border-[#14213D]/[0.07] px-4 py-2.5 flex items-start gap-3"
                >
                  <span
                    dir="ltr"
                    className="w-6 h-6 rounded-full bg-[#14213D] text-[#F2EFE9] text-xs font-bold grid place-items-center shrink-0 mt-0.5 tabular-nums"
                  >
                    {i + 1}
                  </span>
                  <div className="text-sm text-[#14213D] leading-relaxed">
                    <span className="inline-block me-3">
                      من {partName(wire.from_part)} <bdi className="font-semibold">{wire.from_pin}</bdi>
                    </span>
                    <span className="inline-block me-3">
                      إلى {partName(wire.to_part)} <bdi className="font-semibold">{wire.to_pin}</bdi>
                    </span>
                    {wire.note && <small className="block text-xs text-[#14213D]/70 mt-0.5">{wire.note}</small>}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}

        {!result.is_verified_preset && (
          <p className="wiring-policy">لحماية لوحتك، نعرض مخطط التوصيل فقط للحزم التي راجعها الفريق.</p>
        )}

        <aside className="assembly-note"><strong>تنبيه السلامة</strong><p>{result.safety_warning}</p></aside>

        <div className="mt-6 pt-5 border-t border-[#14213D]/10 flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={!available.length}
            onClick={() => { addMultipleItems(available); setIsCartOpen(true); }}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#FF6B1A] text-[#14213D] hover:bg-[#FF7F36] active:bg-[#E85D0E] font-bold shadow-[0_6px_18px_-4px_rgba(255,107,26,0.45)] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>أضف القطع المتوفرة للسلة</span>
          </button>
          {available.length > 0 && (
            <WhatsAppOrderButton
              className={secondaryActionClass}
              icon={<WhatsAppIcon className="w-4 h-4 shrink-0" />}
              label="افتح مسودة واتساب"
              intent={{ source: "project", title: result.title, items: available.map(({ product, quantity }) => ({ product_id: product.id, quantity })) }}
            />
          )}
          <button
            type="button"
            disabled={!available.length}
            onClick={copyBom}
            className={secondaryActionClass}
          >
            {isCopied
              ? <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
              : <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />}
            <span>نسخ قائمة القطع (BOM)</span>
          </button>
          <button
            type="button"
            onClick={() => requestProjectSave(prompt, { ...result, total_usd: totalUsd })}
            className={secondaryActionClass}
          >
            <Bookmark className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>حفظ المشروع</span>
          </button>
        </div>
        <p role="status">{feedback}</p>
      </div>
    </article>
  );
}

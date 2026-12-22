import { useEffect, useRef, useState } from "react";
import { Eye, ShoppingBag } from "lucide-react";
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

  const hasDiscount =
    typeof product.previous_price_usd === "number" &&
    product.previous_price_usd > product.price_usd;

  return (
    <article className="group flex flex-col h-full min-w-0 overflow-hidden bg-white rounded-3xl border border-[#14213D]/12 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#14213D]/25 hover:shadow-[0_16px_32px_-8px_rgba(20,33,61,0.12),0_4px_12px_-2px_rgba(20,33,61,0.06)]">
      <button
        type="button"
        aria-label={"عرض تفاصيل " + product.name}
        onClick={() => setSelectedProduct(product)}
        className="w-full overflow-hidden bg-white focus-visible:outline-offset-[-4px]"
      >
        <div className="w-full bg-white group-hover:scale-105 transition-transform duration-500 ease-out">
          <ProductVisual product={product} />
        </div>
      </button>

      <div
        aria-hidden="true"
        className="mx-4 h-px bg-[#14213D]/[0.08] transition-colors duration-300 group-hover:bg-[#14213D]/15"
      />

      <div className="flex flex-col flex-1 p-4 text-right">
        <h3 className="m-0 text-sm sm:text-base font-bold leading-snug text-[#14213D]">
          <button
            type="button"
            onClick={() => setSelectedProduct(product)}
            className="text-start hover:text-[#FF6B1A] transition-colors"
          >
            {product.name}
          </button>
        </h3>

        <div className="mt-auto pt-3">
          <div className="mb-3 flex items-baseline gap-2">
            <strong dir="ltr" className="text-base sm:text-xl font-bold text-[#FF6B1A]">
              {usd(product.price_usd)}
            </strong>
            {hasDiscount && (
              <del dir="ltr" className="text-xs sm:text-sm text-[#14213D]/45">
                {usd(product.previous_price_usd!)}
              </del>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={!product.in_stock}
              onClick={add}
              aria-live="polite"
              className={`w-full sm:flex-1 min-w-0 inline-flex items-center justify-center gap-1.5 min-h-11 px-3 py-2.5 text-xs sm:text-sm font-bold transition-all duration-200 ${
                !product.in_stock
                  ? "bg-[#F2EFE9]/70 text-[#14213D]/40 cursor-not-allowed"
                  : added
                    ? "bg-[#FF6B1A] text-white shadow-[0_6px_16px_-4px_rgba(255,107,26,0.35)]"
                    : "bg-[#F2EFE9] text-[#14213D] hover:bg-[#FF6B1A] hover:text-white hover:shadow-[0_6px_16px_-4px_rgba(255,107,26,0.35)]"
              }`}
            >
              <ShoppingBag size={16} aria-hidden="true" className="shrink-0" />
              <span className="truncate">
                {product.in_stock ? (added ? "✓ أُضيف للسلة" : "أضف للسلة") : "غير متوفر"}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedProduct(product)}
              className="hidden sm:inline-flex shrink-0 items-center justify-center gap-1 min-h-11 border border-[#14213D]/15 bg-white px-3 py-2.5 text-sm font-semibold text-[#14213D] hover:border-[#14213D]/40 hover:bg-[#F2EFE9]/60 transition-colors duration-200"
            >
              <Eye size={15} aria-hidden="true" className="shrink-0" />
              <span>التفاصيل</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

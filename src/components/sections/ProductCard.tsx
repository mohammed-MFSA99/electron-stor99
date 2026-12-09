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
    <article className="group flex flex-col min-w-0 overflow-hidden bg-white rounded-3xl border border-[#14213D]/12 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-[#FF6B1A]/50">
      <button
        type="button"
        aria-label={"عرض تفاصيل " + product.name}
        onClick={() => setSelectedProduct(product)}
        className="w-full overflow-hidden focus-visible:outline-offset-[-4px]"
      >
        <div className="w-full group-hover:scale-105 transition-transform duration-500 ease-out">
          <ProductVisual product={product} />
        </div>
      </button>

      <div className="p-3.5 sm:p-5 flex-1 flex flex-col text-right">
        <h3 className="m-0 text-sm sm:text-lg font-bold leading-snug text-[#14213D]">
          <button
            type="button"
            onClick={() => setSelectedProduct(product)}
            className="text-start hover:text-[#FF6B1A] transition-colors"
          >
            {product.name}
          </button>
        </h3>

        <div className="mt-2 mb-4 flex items-baseline gap-2">
          <strong dir="ltr" className="text-base sm:text-xl font-bold text-[#FF6B1A]">
            {usd(product.price_usd)}
          </strong>
          {hasDiscount && (
            <del dir="ltr" className="text-xs sm:text-sm text-[#14213D]/45">
              {usd(product.previous_price_usd!)}
            </del>
          )}
        </div>

        <div className="mt-auto flex flex-wrap min-[420px]:flex-nowrap items-center gap-2">
          <button
            type="button"
            disabled={!product.in_stock}
            onClick={add}
            aria-live="polite"
            className={`flex-1 min-w-0 inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-bold transition-all duration-300 ${
              !product.in_stock
                ? "bg-[#F2EFE9] text-[#14213D]/45 cursor-not-allowed"
                : added
                  ? "bg-[#FF6B1A] text-white"
                  : "bg-[#F6F1EA] text-[#14213D] hover:bg-[#FF6B1A] hover:text-white"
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
            className="shrink-0 inline-flex items-center justify-center gap-1 rounded-xl border border-[#14213D]/15 bg-white px-2.5 sm:px-3 py-2.5 text-xs sm:text-sm font-semibold text-[#14213D] hover:border-[#14213D]/40 hover:bg-[#F6F1EA]/60 transition-colors"
          >
            <Eye size={15} aria-hidden="true" className="shrink-0" />
            <span>التفاصيل</span>
          </button>
        </div>
      </div>
    </article>
  );
}

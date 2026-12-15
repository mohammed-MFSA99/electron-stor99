import { useState } from "react";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { usd } from "@/lib/whatsapp";
import type { Product } from "@/types/elektron";
import { specRows } from "../sections/ProductCard";
import ProductVisual from "../sections/ProductVisual";
import StoreDialog from "./StoreDialog";

function ProductModalContent({ product }: { product: Product }) {
  const { setSelectedProduct, addItem, setIsCartOpen } = useStore();
  const [quantity, setQuantity] = useState(1);

  return (
    <StoreDialog
      title={product.name}
      onDismiss={() => setSelectedProduct(null)}
      hideHeader
      className="product-modal bg-white border border-[#14213D]/12 p-5 sm:p-7 max-h-[90vh] overflow-y-auto shadow-[0_20px_50px_rgba(20,33,61,0.16)]"
    >
      <div className="flex justify-end mb-2 sm:mb-0">
        <button
          type="button"
          aria-label="إغلاق"
          onClick={() => setSelectedProduct(null)}
          className="w-9 h-9 rounded-full bg-transparent border-0 text-[#14213D]/70 flex items-center justify-center transition-colors duration-200 hover:bg-[#FEE2E2] hover:text-[#DC2626] sm:absolute sm:top-4 sm:left-4 sm:z-10"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      <div className="quick-view">
        <div className="bg-[#F2EFE9]/65 border border-[#14213D]/10 rounded-2xl p-3 sm:p-4 overflow-hidden">
          <div className="rounded-xl overflow-hidden bg-white max-w-[210px] sm:max-w-none mx-auto">
            <ProductVisual product={product} />
          </div>
        </div>

        <div className="text-right">
          <div className="flex flex-wrap items-center gap-2 sm:pe-11">
            <span className="bg-[#F2EFE9] text-[#14213D] text-xs font-medium px-3 py-1 rounded-full">
              {product.category}
            </span>
            {product.in_stock ? (
              <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200/70 text-xs font-medium px-3 py-1 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                متوفر في المخزون
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 bg-red-50 text-red-700 border border-red-200/70 text-xs font-medium px-3 py-1 rounded-full">
                غير متوفر
              </span>
            )}
          </div>

          <h2 className="text-xl! sm:text-[22px]! font-bold text-[#14213D] leading-snug! mt-2 mb-4! sm:pe-11">
            {product.name}
          </h2>

          <div className="overflow-hidden rounded-xl border border-[#14213D]/10">
            <table aria-label="المواصفات الهندسية" className="w-full text-start border-collapse">
              <tbody>
                {specRows.map(([key, label]) => (
                  <tr
                    key={key}
                    className="odd:bg-[#F2EFE9]/40 even:bg-white border-b border-[#14213D]/10 last:border-b-0"
                  >
                    <th scope="row" className="px-3.5 py-2.5 text-xs sm:text-sm font-bold text-[#14213D]/80 text-start">
                      {label}
                    </th>
                    <td className="px-3.5 py-2.5 text-xs sm:text-sm text-[#14213D] text-start">
                      {product.specs[key]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <aside className="safety rounded-xl">
            <strong>التوافق والسلامة</strong>
            <p>{product.safety_note}</p>
          </aside>

          <div className="flex items-center justify-between gap-4 pt-3.5 mt-3.5 border-t border-[#14213D]/10">
            <div className="flex items-center gap-2.5">
              <span className="text-xs sm:text-sm font-semibold text-[#14213D]/80">الكمية</span>
              <div
                dir="ltr"
                className="inline-flex items-center rounded-full border border-[#14213D]/15 bg-[#F2EFE9]/50 h-10 px-1.5 gap-1"
              >
                <button
                  type="button"
                  aria-label="تقليل الكمية"
                  disabled={!product.in_stock || quantity <= 1}
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="w-7 h-7 rounded-full grid place-items-center text-[#14213D] hover:bg-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Minus size={14} aria-hidden="true" />
                </button>
                <span className="min-w-[2ch] text-center text-sm font-bold text-[#14213D] tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="زيادة الكمية"
                  disabled={!product.in_stock}
                  onClick={() => setQuantity(q => q + 1)}
                  className="w-7 h-7 rounded-full grid place-items-center text-[#14213D] hover:bg-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Plus size={14} aria-hidden="true" />
                </button>
              </div>
            </div>

            <strong dir="ltr" className="text-xl sm:text-2xl font-bold text-[#FF6B1A] tabular-nums">
              {usd(product.price_usd * quantity)}
            </strong>
          </div>

          <button
            type="button"
            disabled={!product.in_stock}
            onClick={() => {
              addItem(product, quantity);
              setSelectedProduct(null);
              setIsCartOpen(true);
            }}
            className={`w-full h-11 rounded-full mt-3.5 inline-flex items-center justify-center gap-2 text-sm sm:text-base font-semibold transition-colors duration-200 ${
              product.in_stock
                ? "bg-[#FF6B1A] text-white hover:bg-[#D9530B]"
                : "bg-[#F2EFE9] text-[#14213D]/45 cursor-not-allowed"
            }`}
          >
            <ShoppingBag size={16} aria-hidden="true" className="shrink-0" />
            <span>{product.in_stock ? "أضف للسلة" : "غير متوفر"}</span>
          </button>
        </div>
      </div>
    </StoreDialog>
  );
}

export default function ProductModal() {
  const { selectedProduct } = useStore();
  if (!selectedProduct) return null;
  return <ProductModalContent key={selectedProduct.id} product={selectedProduct} />;
}

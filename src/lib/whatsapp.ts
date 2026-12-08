import { phone as storePhone } from "@/data/site-content";
import type { CartItem } from "@/types/elektron";

export function usd(amount: number) {
  return "$" + amount.toFixed(2) + " USD";
}

export function formatBomText(items: CartItem[], totalUsd: number): string {
  const lines = items.filter(item => item.product.in_stock).map(({ product, quantity }) =>
    `• ${product.name} — الكمية: ${quantity} × ${usd(product.price_usd)} = ${usd(quantity * product.price_usd)}`
  );
  return ["السلام عليكم، أود تأكيد توفر القطع التالية:", "", ...lines, "", "الإجمالي: " + usd(totalUsd)].join("\n");
}

export function buildWhatsAppOrderUrl(items: CartItem[], totalUsd: number, phone = storePhone): string {
  return `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(formatBomText(items, totalUsd))}`;
}

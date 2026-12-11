import { phone as storePhone } from "@/data/site-content";
import type { CartItem } from "@/types/elektron";

export function usd(amount: number) {
  return "$" + amount.toFixed(2) + " USD";
}

const lri = (value: string) => `\u2066${value}\u2069`;

export function formatBomText(items: CartItem[], totalUsd: number): string {
  const header = "السلام عليكم، أود تأكيد توفر القطع التالية:";
  const itemBlocks = items
    .filter(item => item.product.in_stock)
    .map(({ product, quantity }) => {
      const titleLine = `• *${product.name}* — الكمية: ${quantity}`;
      const priceText = quantity > 1
        ? `${quantity} × $${product.price_usd.toFixed(2)} = ${usd(quantity * product.price_usd)}`
        : usd(product.price_usd);
      const priceLine = `  السعر: ${lri(priceText)}`;
      return `${titleLine}\n${priceLine}`;
    });

  const totalLine = `*الإجمالي: ${lri(usd(totalUsd))}*`;
  return [
    header,
    ...(itemBlocks.length ? ["", itemBlocks.join("\n\n")] : []),
    "",
    "--------------------",
    totalLine,
  ].join("\n");
}

export function buildWhatsAppOrderUrl(items: CartItem[], totalUsd: number, phone = storePhone): string {
  return `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(formatBomText(items, totalUsd))}`;
}

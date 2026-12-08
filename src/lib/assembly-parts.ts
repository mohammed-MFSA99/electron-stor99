import type { PresetItem, Product } from "@/types/elektron";

export function resolveAssemblyParts(items: PresetItem[], catalog: Product[]) {
  return items.flatMap(item => {
    const product = catalog.find(candidate => candidate.id === item.product_id);
    return product ? [{ product, quantity: item.quantity, role: item.role }] : [];
  });
}

export function assemblyTotal(items: PresetItem[], catalog: Product[]) {
  const cents = resolveAssemblyParts(items, catalog).reduce((sum, { product, quantity }) =>
    product.in_stock ? sum + Math.round(product.price_usd * 100) * quantity : sum, 0);
  return cents / 100;
}

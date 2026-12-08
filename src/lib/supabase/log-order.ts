import type { CartItem } from "@/types/elektron";

import { getBrowserClient } from "./client";

export async function logOrderDraft(items: CartItem[], totalUsd: number) {
  const client = getBrowserClient();
  if (!client) return;
  const { data, error: authError } = await client.auth.getSession();
  if (authError) throw authError;
  const { error } = await client.from("orders").insert({
    user_id: data.session?.user.id ?? null,
    items: items.map(({ product, quantity }) => ({
      product_id: product.id, name: product.name, price_usd: product.price_usd, quantity,
    })),
    total_usd: totalUsd,
  });
  if (error) throw error;
}

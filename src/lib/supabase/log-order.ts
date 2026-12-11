import type { CartItem } from "@/types/elektron";

import { getBrowserClient } from "./client";

type DraftResult = { ok: true } | { ok: false; reason: "unavailable" | "session" | "write" };

export async function logOrderDraft(items: CartItem[], totalUsd: number, expectedUserId: string): Promise<DraftResult> {
  try {
    const client = getBrowserClient();
    if (!client) return { ok: false, reason: "unavailable" };
    const { data: { session }, error: authError } = await client.auth.getSession();
    const userId = session?.user?.id;
    if (authError || !userId || userId !== expectedUserId ||
      (session.expires_at !== undefined && session.expires_at <= Date.now() / 1000)) {
      return { ok: false, reason: "session" };
    }
    const { error } = await client.from("orders").insert({
      user_id: userId,
      items: items.map(({ product, quantity }) => ({
        product_id: product.id, name: product.name, price_usd: product.price_usd, quantity,
      })),
      total_usd: totalUsd,
    });
    return error ? { ok: false, reason: "write" } : { ok: true };
  } catch {
    return { ok: false, reason: "unavailable" };
  }
}

import type { CartItem } from "@/types/elektron";

export async function logOrderDraft(items: CartItem[], totalUsd: number) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return;
  const { createBrowserClient } = await import("@supabase/ssr");
  const client = createBrowserClient(url, key);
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

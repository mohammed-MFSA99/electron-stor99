import { fallbackProducts } from "@/data/fallback-products";
import { fallbackPresets } from "@/data/fallback-presets";
import type { Product, Preset } from "@/types/elektron";
import { getServerClient } from "./supabase/server";

async function readRows<T>(table: "products" | "presets", fallback: T[]): Promise<T[]> {
  const client = await getServerClient();
  if (!client) return fallback;
  try {
    const { data, error } = await client.from(table).select("*").order("id").abortSignal(AbortSignal.timeout(5000));
    return error ? fallback : (data ?? []) as T[];
  } catch { return fallback; }
}

export const getCatalogProducts = (): Promise<Product[]> => readRows("products", fallbackProducts);
export const getVerifiedPresets = (): Promise<Preset[]> => readRows("presets", fallbackPresets);

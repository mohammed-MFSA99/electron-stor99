import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { getSupabaseConfig } from "./config";

export async function getServerClient() {
  const config = getSupabaseConfig();
  if (!config) return null;
  const jar = await cookies();
  return createServerClient(config.url, config.key, {
    cookies: {
      getAll: () => jar.getAll(),
      setAll(entries) {
        try {
          for (const { name, value, options } of entries) jar.set(name, value, options);
        } catch { /* Server components have read-only cookies. The callback can write them. */ }
      },
    },
  });
}

import { NextResponse } from "next/server";
import { getServerClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  if (code) {
    const client = await getServerClient();
    try {
      const result = await client?.auth.exchangeCodeForSession(code);
      if (result && !result.error) return NextResponse.redirect(new URL("/", url));
    } catch { /* Offer a fresh sign-in when the exchange fails. */ }
  }
  return NextResponse.redirect(new URL("/?auth=retry", url));
}

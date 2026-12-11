import { useState, type FormEvent } from "react";
import { useStore } from "@/context/StoreContext";
import { getBrowserClient } from "@/lib/supabase/client";
import { getSupabaseConfig } from "@/lib/supabase/config";
import StoreDialog from "./StoreDialog";

export default function AuthModal() {
  const { dismissAuth, isOrderLogin } = useStore();
  const [signup, setSignup] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const client = getBrowserClient();

  async function emailAuth(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!client || busy) return;
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email")).trim();
    const password = String(form.get("password"));
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setMessage("اكتب بريدًا إلكترونيًا صحيحًا.");
    if (!password || (signup && password.length < 6)) return setMessage(signup ? "استخدم كلمة مرور من ستة أحرف على الأقل." : "أدخل كلمة المرور.");
    setBusy(true);
    setMessage("");
    try {
      const result = signup
        ? await client.auth.signUp({ email, password, options: { emailRedirectTo: location.origin + "/auth/callback" } })
        : await client.auth.signInWithPassword({ email, password });
      if (result.error) setMessage(signup ? "تعذّر إنشاء الحساب. تحقّق من البريد وكلمة المرور وحاول مجددًا." : "تعذّر الدخول. تحقّق من البريد وكلمة المرور وتأكيد حسابك.");
      else if (signup && !result.data.session) setMessage("راجع بريدك الإلكتروني لتأكيد الحساب، ثم سجّل الدخول.");
    } catch { setMessage("تعذّر الاتصال بخدمة الحسابات. حاول مجددًا."); }
    finally { setBusy(false); }
  }

  async function googleAuth() {
    const config = getSupabaseConfig();
    if (!client || !config || busy) return;
    setBusy(true);
    setMessage("");
    try {
      const settings = await fetch(config.url + "/auth/v1/settings", {
        headers: { apikey: config.key }, cache: "no-store", signal: AbortSignal.timeout(8000),
      });
      if (!settings.ok) throw new Error("Auth settings unavailable");
      if (!(await settings.json()).external?.google) {
        setMessage("تسجيل الدخول بحساب Google غير مفعّل حاليًا. يمكنك الدخول بالبريد الإلكتروني أو إنشاء حساب.");
        setBusy(false);
        return;
      }
      const { error } = await client.auth.signInWithOAuth({ provider: "google", options: { redirectTo: location.origin + "/auth/callback" } });
      if (error) throw error;
    } catch { setMessage("تعذّر فتح تسجيل الدخول باستخدام Google."); setBusy(false); }
  }
  return <StoreDialog title="حساب إلكترون" onDismiss={dismissAuth}>
    {isOrderLogin && <p className="account-note" role="status">يرجى تسجيل الدخول أولاً لتأكيد طلبك عبر واتساب وحفظ بيانات الطلب.</p>}
    <div className="account-tabs">{["تسجيل الدخول", "إنشاء حساب"].map((label, index) =>
      <button key={label} disabled={busy} aria-pressed={signup === Boolean(index)}
        onClick={() => { setSignup(Boolean(index)); setMessage(""); }}>{label}</button>)}</div>
    {!client && <p className="account-note">تحتاج خدمة الحسابات إلى إعداد اتصال Supabase. يمكنك تصفّح المتجر وتجهيز طلبك كزائر.</p>}
    <button className="pill primary google-auth" disabled={!client || busy} onClick={googleAuth}>المتابعة باستخدام حساب Google</button>
    <form className="account-form" noValidate onSubmit={emailAuth}>
      <label>البريد الإلكتروني<input type="email" dir="ltr" name="email" autoComplete="email" required /></label>
      <label>كلمة المرور<input type="password" dir="ltr" name="password" autoComplete={signup ? "new-password" : "current-password"} required /></label>
      <button className="pill outline" disabled={!client || busy}>{busy ? "جارٍ الاتصال…" : signup ? "إنشاء حساب" : "تسجيل الدخول"}</button>
    </form>
    <p role="status">{message}</p>
  </StoreDialog>;
}

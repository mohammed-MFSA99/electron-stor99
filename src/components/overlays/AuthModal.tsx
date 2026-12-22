import Image from "next/image";
import { ArrowLeft, Eye, EyeOff, LockKeyhole, Mail, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { contact } from "@/data/site-content";
import { useLayoutEffect, useState, type FormEvent } from "react";
import { useStore } from "@/context/StoreContext";
import { getBrowserClient } from "@/lib/supabase/client";
import { getSupabaseConfig } from "@/lib/supabase/config";
import StoreDialog from "./StoreDialog";

export default function AuthModal() {
  const { dismissAuth, isOrderLogin } = useStore();
  const [signup, setSignup] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [visible, setVisible] = useState(false);
  const [help, setHelp] = useState(false);
  const [closing, setClosing] = useState(false);
  const [invalid, setInvalid] = useState<"email" | "password" | null>(null);
  const reduce = useReducedMotion();
  const heading = signup ? "أنشئ حسابك في إلكترون" : "مرحبًا بعودتك";
  const client = getBrowserClient();

  // Capture the opener before StoreDialog moves focus into the modal.
  useLayoutEffect(() => {
    const opener = document.activeElement;
    return () => {
      queueMicrotask(() => {
        if (document.activeElement === document.body && opener instanceof HTMLElement && opener.isConnected) {
          opener.focus({ preventScroll: true });
        }
      });
    };
  }, []);

  function close() {
    if (reduce) dismissAuth();
    else setClosing(true);
  }

  function changeMode(next: boolean) {
    if (signup === next) return;
    setSignup(next);
    setVisible(false);
    setMessage("");
    setInvalid(null);
    setHelp(false);
  }

  async function emailAuth(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!client || busy) return;
    function problem(field: "email" | "password", text: string) {
      setInvalid(field);
      setMessage(text);
      event.currentTarget.querySelector<HTMLInputElement>(`[name="${field}"]`)?.focus();
    }
    setInvalid(null);
    setHelp(false);
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email")).trim();
    const password = String(form.get("password"));
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return problem("email", "اكتب بريدًا إلكترونيًا صحيحًا.");
    if (!password || (signup && password.length < 6)) return problem("password", signup ? "استخدم كلمة مرور من ستة أحرف على الأقل." : "أدخل كلمة المرور.");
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
    setInvalid(null);
    setHelp(false);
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
  return (
    <StoreDialog title={signup ? "إنشاء حساب" : "تسجيل الدخول"} onDismiss={close} hideHeader className="auth-dialog">
      <motion.div
        className="auth-sheet"
        initial={reduce ? false : { opacity: 0, scale: 0.97, y: 9 }}
        animate={closing ? { opacity: 0, scale: 0.98, y: 5 } : { opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: reduce ? 0 : closing ? 0.2 : 0.32, ease: "easeOut" }}
        onAnimationComplete={() => { if (closing) dismissAuth(); }}
      >
        <div className="row">
          <Image src="/identity/wordmark-navy.svg" width={90} height={37} alt="إلكترون" />
          <button className="auth-icon" type="button" aria-label="إغلاق" onClick={close}><X aria-hidden size={20} /></button>
        </div>
        <motion.div key={heading} initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.18 }}>
          <h2>{heading}</h2>
          <p>{signup ? "احفظ مشاريعك وقوائم القطع وارجع إليها في أي وقت." : "سجّل الدخول للوصول إلى مشاريعك ومتابعة طلباتك."}</p>
        </motion.div>
        {isOrderLogin && <p className="account-note" role="status">سجّل الدخول لتأكيد طلبك عبر واتساب وحفظ بيانات الطلب.</p>}
        <div className="account-tabs">
          {["تسجيل الدخول", "إنشاء حساب"].map((label, index) => (
            <button key={label} type="button" disabled={busy} aria-pressed={signup === Boolean(index)}
              onClick={() => changeMode(Boolean(index))}>{label}</button>
          ))}
        </div>
        {!client && <p className="account-note">خدمة الحسابات غير متاحة حاليًا. يمكنك تصفّح المتجر وتجهيز طلبك كزائر.</p>}
        <button className="google-auth" type="button" disabled={!client || busy} onClick={googleAuth}>
          <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true">
            <path fill="#4285f4" d="M22.6 12.3c0-.8-.06-1.5-.2-2.2H12v4.2h6a5 5 0 0 1-2.2 3.3v2.8h3.6c2.1-2 3.2-4.7 3.2-8.1Z"/>
            <path fill="#34a853" d="M12 23c3 0 5.6-1 7.4-2.6l-3.6-2.8A6.6 6.6 0 0 1 5.7 14H2v2.9A11 11 0 0 0 12 23Z"/>
            <path fill="#fbbc05" d="M5.7 14a7 7 0 0 1 0-4V7.1H2a11 11 0 0 0 0 9.8L5.7 14Z"/>
            <path fill="#ea4335" d="M12 5.3c1.7 0 3.1.6 4.3 1.7l3.2-3.1A10.8 10.8 0 0 0 12 1 11 11 0 0 0 2 7.1L5.7 10A6.6 6.6 0 0 1 12 5.3Z"/>
          </svg>
          المتابعة باستخدام Google
        </button>
        <div className="auth-divider">أو</div>
        <form className="account-form" noValidate onSubmit={emailAuth} onInput={() => { setInvalid(null); setMessage(""); }}>
          <label htmlFor="account-email">البريد الإلكتروني</label>
          <div className="auth-field">
            <Mail aria-hidden size={19} />
            <input id="account-email" type="email" dir="ltr" name="email" autoComplete="email" required
              placeholder="name@example.com" aria-invalid={invalid === "email"} aria-describedby={invalid === "email" ? "email-error" : undefined} />
          </div>
          {invalid === "email" && <p className="auth-error" id="email-error" role="alert">{message}</p>}
          <label htmlFor="account-password">كلمة المرور</label>
          <div className="auth-field">
            <LockKeyhole aria-hidden size={19} />
            <input key={heading} id="account-password" type={visible ? "text" : "password"} dir="ltr" name="password"
              autoComplete={signup ? "new-password" : "current-password"} required aria-invalid={invalid === "password"}
              aria-describedby={invalid === "password" ? "password-error" : signup ? "password-hint" : undefined} />
            <button type="button" className="auth-icon" aria-label={visible ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
              onClick={() => setVisible(!visible)}>{visible ? <EyeOff aria-hidden size={19} /> : <Eye aria-hidden size={19} />}</button>
          </div>
          {invalid === "password" && <p className="auth-error" role="alert" id="password-error">{message}</p>}
          {signup ? invalid !== "password" && <p id="password-hint">استخدم 6 أحرف على الأقل.</p> : (
            <button type="button" className="auth-help" aria-expanded={help} onClick={() => setHelp(!help)}>نسيت كلمة المرور؟</button>
          )}
          {help && <p className="account-note">إذا أنشأت حسابك باستخدام Google، استخدم زر المتابعة أعلاه. للمساعدة، <a href={contact} target="_blank" rel="noopener noreferrer">تواصل معنا عبر واتساب</a> دون مشاركة كلمة المرور أو رمز التحقق.</p>}
          <button type="submit" className="auth-submit" disabled={!client || busy}>
            {busy ? "جارٍ الاتصال…" : signup ? "إنشاء حساب" : "تسجيل الدخول"} <ArrowLeft size={19} aria-hidden />
          </button>
          <p role="status">{!invalid && message}</p>
        </form>
      </motion.div>
    </StoreDialog>
  );
}

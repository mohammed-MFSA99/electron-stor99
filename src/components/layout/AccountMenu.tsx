import { useEffect, useRef, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { Bookmark, LogOut, UserRound } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useStore } from "@/context/StoreContext";

export default function AccountMenu({ user, openProjects }: { user: User; openProjects: () => void }) {
  const { signOut } = useStore();
  const [open, setOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const mousePress = useRef(false);
  const reduce = useReducedMotion();
  const metadata = user.user_metadata;
  const name = [metadata?.first_name, metadata?.full_name, metadata?.name, metadata?.display_name]
    .find(value => typeof value === "string" && value.trim())?.trim().split(/\s+/)[0];

  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      if (!container.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (container.current?.contains(document.activeElement)) trigger.current?.focus();
      setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  function showProjects() {
    trigger.current?.focus({ preventScroll: true });
    setOpen(false);
    openProjects();
  }

  return <div className="nav-account" ref={container}
    onPointerEnter={event => { if (event.pointerType === "mouse") setOpen(true); }}
    onPointerLeave={event => {
      if (event.pointerType === "mouse" && !container.current?.querySelector(":focus-visible")) setOpen(false);
    }}
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}>
    <button ref={trigger} type="button" aria-label="حسابي" aria-expanded={open}
      aria-controls={open ? "account-options" : undefined}
      onPointerDown={event => { mousePress.current = event.pointerType === "mouse"; }}
      aria-describedby="account-shortcut" aria-keyshortcuts="ArrowDown"
      onKeyDown={event => {
        if (event.key !== "ArrowDown") return;
        event.preventDefault();
        setOpen(true);
        requestAnimationFrame(() => container.current?.querySelector<HTMLButtonElement>(".account-popover button")?.focus());
      }} onClick={event => {
        if (event.detail > 0 && mousePress.current) showProjects();
        else setOpen(value => !value);
      }}>
      <UserRound aria-hidden="true" /><span className="session-dot" />
    </button>
    <span hidden id="account-shortcut">اضغط السهم للأسفل لعرض خيارات الحساب</span>
    <AnimatePresence>
      {open && <motion.div key="options" className="account-popover" id="account-options"
        initial={reduce ? false : { opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0, pointerEvents: "auto" }}
        transition={{ duration: reduce ? 0 : .22, ease: "easeOut" }}
        exit={{ opacity: 0, y: reduce ? 0 : -6, pointerEvents: "none", transition: { duration: reduce ? 0 : .16 } }}>
      <div role="group" aria-label="خيارات الحساب">
        <div className="account-greeting">
          <strong>{name ? <>أهلًا، <bdi>{name}</bdi></> : "أهلًا بك"}</strong>
          {user.email && <bdi dir="ltr">{user.email}</bdi>}
        </div>
        <button type="button" onClick={showProjects}><Bookmark aria-hidden="true" />مشاريعي المحفوظة</button>
        <button type="button" onClick={() => { setOpen(false); void signOut(); }}>
          <LogOut aria-hidden="true" />تسجيل الخروج
        </button>
      </div>
      </motion.div>}
    </AnimatePresence>
  </div>;
}

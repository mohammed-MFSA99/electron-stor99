import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

export default function StoreDialog({ title, onDismiss, className = "", hideHeader = false, children }: {
  title: string; onDismiss: () => void; className?: string; hideHeader?: boolean; children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    const scrollY = window.scrollY;
    const prevBodyOverflow = document.body.style.overflow;
    const prevScrollBehavior = document.documentElement.style.scrollBehavior;

    document.documentElement.style.scrollBehavior = "auto";
    document.body.style.overflow = "hidden";
    dialog.showModal();
    dialog.focus({ preventScroll: true });

    if (window.scrollY !== scrollY) {
      window.scrollTo({ top: scrollY, behavior: "instant" });
    }
    document.documentElement.style.scrollBehavior = prevScrollBehavior;

    return () => {
      document.documentElement.style.scrollBehavior = "auto";
      if (dialog.open) dialog.close();
      document.body.style.overflow = prevBodyOverflow;
      if (window.scrollY !== scrollY) {
        window.scrollTo({ top: scrollY, behavior: "instant" });
      }
      document.documentElement.style.scrollBehavior = prevScrollBehavior;
    };
  }, []);
  return <dialog ref={ref} tabIndex={-1} aria-label={title} className={"store-dialog " + className}
    onCancel={event => { event.preventDefault(); onDismiss(); }}
    onClick={event => { if (event.target === event.currentTarget) {
      const rect = event.currentTarget.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) onDismiss();
    } }}>
    {!hideHeader && (
      <div className="row dialog-heading"><h2>{title}</h2>
        <button
          type="button"
          aria-label="إغلاق"
          onClick={onDismiss}
          className="w-9 h-9 shrink-0 rounded-full bg-transparent border-0 text-[#14213D]/70 flex items-center justify-center transition-colors duration-200 hover:bg-[#FEE2E2] hover:text-[#DC2626]"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>
    )}
    {children}
  </dialog>;
}

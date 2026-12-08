import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

export default function StoreDialog({ title, onDismiss, className = "", children }: {
  title: string; onDismiss: () => void; className?: string; children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return <dialog ref={ref} aria-label={title} className={"store-dialog " + className}
    onCancel={event => { event.preventDefault(); onDismiss(); }}
    onClick={event => { if (event.target === event.currentTarget) {
      const rect = event.currentTarget.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) onDismiss();
    } }}>
    <div className="row dialog-heading"><h2>{title}</h2>
      <button aria-label="إغلاق" onClick={onDismiss}><X /></button></div>
    {children}
  </dialog>;
}

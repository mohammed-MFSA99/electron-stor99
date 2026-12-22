import { useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import StoreDialog from "./StoreDialog";
import "./drawers.css";

export default function StoreDrawer({ title, count, onDismiss, children, footer }: {
  title: string; count?: number; onDismiss: () => void;
  children: ReactNode; footer?: ReactNode;
}) {
  const reduce = useReducedMotion();
  const [closing, setClosing] = useState(false);
  const close = () => reduce ? onDismiss() : setClosing(true);
  return <StoreDialog title={title} hideHeader className="store-drawer" onDismiss={close}>
    <motion.div className="drawer-panel" inert={closing}
      initial={reduce ? false : { x: "-100%" }} animate={{ x: closing ? "-100%" : "0%" }}
      transition={{ duration: reduce ? 0 : closing ? .21 : .36, ease: [.22, .8, .3, 1] }}
      onAnimationComplete={() => { if (closing) onDismiss(); }}>
      <div className="drawer-heading">
        <h2>{title}</h2>{count !== undefined && <span>{count}</span>}
        <button className="drawer-icon" aria-label="إغلاق" onClick={close}><X /></button>
      </div>
      <div className="drawer-content">{children}</div>
      {footer}
    </motion.div>
  </StoreDialog>;
}

export function DrawerEmpty({ icon, title, description, target, label, dismiss }: {
  icon: ReactNode; title: string; description: string; target: string; label: string; dismiss: () => void;
}) {
  return <div className="drawer-empty">
    {icon}<h3>{title}</h3><p>{description}</p>
    <a className="drawer-action" href={"#" + target} onClick={event => {
      event.preventDefault();
      dismiss();
      requestAnimationFrame(() => {
        const section = document.getElementById(target);
        section?.scrollIntoView({ block: "start" });
        const heading = section?.querySelector("h2");
        if (heading) {
          heading.tabIndex = -1;
          heading.focus({ preventScroll: true });
        }
      });
    }}>{label}</a>
  </div>;
}

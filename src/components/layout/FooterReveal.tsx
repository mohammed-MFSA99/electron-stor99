"use client";

import { animate, inView } from "motion";
import { useEffect, useRef, type ReactNode } from "react";
import styles from "./Footer.module.css";

const enableFooterReveal = true;

export default function FooterReveal({ children, className }: { children: ReactNode; className: string }) {
  const footer = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!enableFooterReveal || !footer.current) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    const groups = footer.current.querySelectorAll<HTMLElement>(
      `.${styles.columns} > *, .${styles.social} > a, .${styles.end}`
    );
    const cleanups: (() => void)[] = [];
    groups.forEach(group => { group.style.opacity = "0"; });
    const stop = inView(groups, element => {
      const icon = element.matches("a");
      const index = Array.from(element.parentElement!.children).indexOf(element);
      const delay = icon ? index * 0.09 : window.innerWidth > 960 ? index * 0.12 : 0;
      const animation = animate(element, {
        opacity: [0, 1],
        y: [icon ? 8 : 18, 0],
      }, {
        duration: icon || element.classList.contains(styles.end) ? 0.85 : 1.35,
        delay,
        ease: [0.32, 0.05, 0.22, 1],
      });
      cleanups.push(() => animation.complete());
    }, { amount: 0.15 });
    const finish = () => {
      stop();
      groups.forEach(group => { group.style.opacity = "1"; });
      cleanups.forEach(complete => complete());
    };
    reduced.addEventListener("change", finish);
    return () => {
      reduced.removeEventListener("change", finish);
      finish();
    };
  }, []);

  return <footer id="footer" ref={footer} className={className}>{children}</footer>;
}

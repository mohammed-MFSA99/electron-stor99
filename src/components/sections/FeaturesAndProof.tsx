"use client";

import { CircuitBoard, ScanLine, Calculator, UserRound } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { inView } from "motion";
import { revealSectionIntro } from "./revealSectionIntro";
import { useEffect, useRef } from "react";
import { pillars } from "@/data/site-content";
import styles from "./FeaturesAndProof.module.css";

const icons = [CircuitBoard, ScanLine, Calculator, UserRound];

function CircuitTrace() {
  return (
    <svg className={styles.trace} aria-hidden="true" viewBox="0 0 280 78" fill="none">
      <g stroke="currentColor" opacity=".12">
        <path d="M280 5H161L131 35H70L27 78M280 55H210L187 78" />
        <circle cx="70" cy="35" r="4" />
      </g>
      <g stroke="var(--orange)" strokeWidth="1.5" opacity=".75">
        <path d="M280 20H180L150 50H85L57 78M280 39H190L160 69H122" />
        <circle cx="118" cy="69" r="4" />
        <circle cx="180" cy="20" r="3" fill="var(--orange)" />
      </g>
    </svg>
  );
}

export default function FeaturesAndProof() {
  const reduced = useReducedMotion();
  const intro = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const block = intro.current;
    if (!block || reduced) return;

    // Keep the server-rendered text readable even without JavaScript.
    let animations: ReturnType<typeof revealSectionIntro> = [];
    const stop = inView(block, () => {
      animations = revealSectionIntro(block.children[0], block.children[1]);
    }, { amount: 0.05 });

    return () => {
      stop();
      animations.forEach(animation => animation.cancel());
    };
  }, [reduced]);

  return (
    <section id="features" aria-labelledby="features-title" className={styles.section}>
      <div className={styles.banner}>
        <CircuitTrace />
        <CircuitTrace />
        <div ref={intro} className={styles.intro}>
          <h2 id="features-title">قبل أول توصيلة</h2>
          <p>كل ما تحتاجه لاختيار قطع مشروعك بثقة، من المواصفات حتى التكلفة.</p>
        </div>
        <motion.div
          className={styles.panel}
          initial="idle"
          whileInView={reduced ? "idle" : "visible"}
          viewport={{ once: true, amount: 0.45 }}
        >
          {pillars.map(([title, body], index) => {
            const Icon = icons[index];
            return (
              <article key={title}>
                {index < pillars.length - 1 && (
                  <span className={styles.track} aria-hidden="true">
                    <motion.span
                        className={styles.pulse}
                        variants={{
                          idle: { opacity: 0 },
                          visible: {
                            opacity: [0, 1, 1, 0],
                            transform: ["var(--from)", "var(--to)"],
                            transition: { delay: 0.18 + index * 0.62, duration: 0.6, ease: "linear" },
                          },
                        }}
                    />
                  </span>
                )}
                <span className={styles.icon} aria-hidden="true"><Icon size={23} strokeWidth={1.8} /></span>
                <div><h3>{title}</h3><p>{body}</p></div>
              </article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

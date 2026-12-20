"use client";

import { useEffect, useRef } from "react";
import { animate } from "motion/mini";
import { steps } from "@/data/site-content";

const STEP_SIGNAL = true;

export default function HowItWorks() {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!STEP_SIGNAL || new URLSearchParams(location.search).get("signal") === "off") return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;
    const root = track.current!;
    const cards = Array.from(root.querySelectorAll("li"));
    const sparks = root.querySelectorAll<HTMLElement>("[data-spark]");
    const animations: ReturnType<typeof animate>[] = [];
    const stop = () => {
      animations.forEach(animation => animation.cancel());
      animations.length = 0;
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || entry.intersectionRatio < 0.48) return;
      observer.disconnect();
      if (reduced.matches) return;

      // Measure the actual gaps so wrapped Arabic descriptions can have different heights.
      const boxes = cards.map(card => card.getBoundingClientRect());
      const bounds = root.getBoundingClientRect();
      const horizontal = boxes.length > 1 && boxes[1].left < boxes[0].left;
      const clear = "0 0 0 0 rgba(255,107,26,0)";
      cards.forEach((card, index) => {
        const delay = index * 0.58;
        animations.push(animate(card.querySelector("span")!, {
          boxShadow: [clear, "0 0 0 3px rgba(255,107,26,.85)", "0 0 0 8px rgba(255,107,26,0)"],
        }, { duration: 0.44, delay, ease: "easeOut" }));

        const next = boxes[index + 1];
        if (!next) return;
        const box = boxes[index];
        const position = (edge: DOMRect, end: boolean) => {
          const x = horizontal ? (end ? edge.right : edge.left) - bounds.left : bounds.width / 2;
          const y = horizontal ? bounds.height / 2 : (end ? edge.top : edge.bottom) - bounds.top;
          return `translate(${x - 3}px, ${y - 3}px)`;
        };
        animations.push(animate(sparks[index], {
          transform: [position(box, false), position(next, true)],
          opacity: [0, 1, 1, 0],
        }, { delay: delay + 0.15, duration: 0.45, ease: "easeInOut" }));
      });
    }, { threshold: 0.48 });
    observer.observe(root);
    reduced.addEventListener("change", stop);
    window.addEventListener("resize", stop);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", stop);
      window.removeEventListener("resize", stop);
      stop();
    };
  }, []);

  return (
    <section id="how" className="band paper" aria-labelledby="how-title">
      <div className="wrap">
        <h2 id="how-title">كيف يعمل إلكترون؟</h2>
        <div ref={track} className="relative">
          <ol className="project-steps">
            {steps.map(([title, body], index) => (
              <li key={title}>
                <span dir="ltr" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
          {steps.slice(1).map(([title]) => (
            <span key={title} aria-hidden="true" data-spark=""
              className="pointer-events-none absolute left-0 top-0 size-1.5 rounded-full bg-orange opacity-0 shadow-[0_0_7px_2px_#ff6b1a99]" />
          ))}
        </div>
      </div>
    </section>
  );
}

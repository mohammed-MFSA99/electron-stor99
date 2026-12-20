"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { MessageCircle, Minus } from "lucide-react";
import { contact, faqs } from "@/data/site-content";

export default function FaqSection() {
  const [active, setActive] = useState<number | null>(null);
  const reduced = useReducedMotion();

  return (
    <section className="band canvas" id="faq" aria-labelledby="faq-title">
      <div className="wrap faq">
        <div className="faq-intro">
          <div className="flex items-center gap-3 text-sm font-bold mb-2">
            <span className="h-1 w-10 rounded-full bg-orange" />مركز المساعدة
          </div>
          <h2 id="faq-title">الأسئلة الشائعة</h2>
          <p>إجابات سريعة تساعدك في اختيار القطع وتجهيز طلبك.</p>
        </div>
        <div className="faq-list">
          {faqs.map(({ question, answer, href, label }, index) => {
            const open = active === index;
            const panel = `faq-answer-${index}`;
            return (
              <div key={question} className="faq-item" data-open={open}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={panel}
                    onPointerDown={(event) => {
                      if (event.pointerType === "touch") {
                        event.currentTarget.setPointerCapture(event.pointerId);
                        event.currentTarget.dataset.pressed = "true";
                      }
                    }}
                    onLostPointerCapture={(event) => {
                      delete event.currentTarget.dataset.pressed;
                    }}
                    onClick={() => setActive(open ? null : index)}
                  >
                    {question}
                    <span aria-hidden="true">
                      <Minus size={19} />
                      <motion.span
                        initial={false}
                        animate={{ rotate: open ? 0 : 90 }}
                        transition={{ duration: reduced ? 0 : 0.22 }}
                      >
                        <Minus size={19} />
                      </motion.span>
                    </span>
                  </button>
                </h3>
                <motion.div
                  id={panel}
                  inert={!open}
                  initial={false}
                  animate={{ height: open ? "auto" : 0 }}
                  transition={{ duration: reduced ? 0 : open ? 0.36 : 0.26, ease: [0.33, 0, 0.2, 1] }}
                >
                  <motion.p
                    initial={false}
                    animate={{ opacity: open ? 1 : 0, y: open || reduced ? 0 : 5 }}
                    transition={{ duration: reduced ? 0 : open ? 0.24 : 0.15 }}
                  >
                    {answer}{href && <> <a href={href}>{label}</a></>}
                  </motion.p>
                </motion.div>
              </div>
            );
          })}
        </div>
        <div className="faq-contact">
          <strong>لم تجد إجابتك؟</strong>
          <a className="pill" href={contact}>
            <MessageCircle size={19} aria-hidden="true" />تواصل معنا عبر واتساب
          </a>
        </div>
      </div>
    </section>
  );
}

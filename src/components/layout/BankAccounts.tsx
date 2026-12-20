"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { PAYMENT_METHODS } from "@/data/site-content";
import styles from "./Footer.module.css";

const demoNumber = (index: number) => String(556670 + index);

const shortNames: Record<string, string> = {
  "/payments/alkuraimi.png": "بنك الكريمي",
  "/payments/qutaibi.png": "بنك القطيبي",
  "/payments/albasiri.png": "بنك البسيري",
  "/payments/bin-dowal.png": "بنك بن دول",
};

export default function BankAccounts() {
  const [active, select] = useState<number | null>(null);
  const [status, setStatus] = useState("");
  const area = useRef<HTMLDivElement>(null);
  const bank = active === null ? null : PAYMENT_METHODS[active];
  const demo = demoNumber(active ?? 0);

  const request = useRef(0);
  async function copyDemo(index: number) {
    const id = ++request.current;
    try {
      await navigator.clipboard.writeText(demoNumber(index));
      if (id === request.current) setStatus("تم نسخ الرقم التجريبي");
    } catch {
      if (id === request.current) setStatus("انسخ يدويًا");
    }
  }

  function show(index: number | null) {
    request.current++;
    setStatus("");
    select(index);
  }

  useEffect(() => {
    if (active === null) return;
    function outside(event: PointerEvent) {
      if (!area.current?.contains(event.target as Node)) select(null);
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (area.current?.contains(document.activeElement)) {
        area.current.querySelector<HTMLButtonElement>('button[aria-expanded="true"]')?.focus();
      }
      select(null);
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [active]);

  return (
    <div ref={area} className={styles.bankArea}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) show(null); }}
      onPointerLeave={e => {
        if (e.pointerType === "mouse" && !e.currentTarget.contains(document.activeElement)) show(null);
      }}>
      <ul className={styles.banks}>
        {PAYMENT_METHODS.map(({ name, logo }, index) => (
          <li key={logo}>
            <button type="button" aria-label={shortNames[logo] ?? name} aria-expanded={index === active}
              onPointerEnter={e => { if (e.pointerType === "mouse") show(index); }}
              onClick={e => {
                if (matchMedia("(hover: none), (pointer: coarse), (max-width: 700px)").matches) {
                  show(index);
                  void copyDemo(index);
                } else {
                  show(index === active && !e.detail ? null : index);
                }
              }}>
              <Image src={logo} alt="" width={40} height={40} />
            </button>
          </li>
        ))}
      </ul>
      {bank && (
        <div className={styles.panel}>
          <div>
            <strong>{shortNames[bank.logo] ?? bank.name}</strong>
            <bdi dir="ltr">{demo}</bdi>
            <span role="status">{status}</span>
          </div>
          <button type="button" aria-label="نسخ الرقم التجريبي" onClick={() => active !== null && copyDemo(active)}>
            {status === "تم نسخ الرقم التجريبي" ? <Check size={18} /> : <Copy size={17} />}
          </button>
        </div>
      )}
    </div>
  );
}

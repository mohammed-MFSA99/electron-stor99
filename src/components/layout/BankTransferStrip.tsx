import Image from "next/image";
import { PAYMENT_METHODS, paymentNotes } from "@/data/site-content";
import styles from "./BankTransferStrip.module.css";

export default function BankTransferStrip({ compact = false }: { compact?: boolean }) {
  return (
    <section className={compact ? styles.compact : styles.footer} aria-label="طرق الدفع والتحويل المعتمدة">
      {!compact && <header>
        <h3>طرق الدفع والتحويل المعتمدة</h3>
        <small>جميع الأسعار بالدولار الأمريكي ($).</small>
      </header>}
      <ul className={styles.logos}>
        {PAYMENT_METHODS.map(({ name, logo }) => (
          <li key={logo}>
            <Image src={logo} alt={name} fill sizes={compact ? "52px" : "72px"} />
          </li>
        ))}
      </ul>
      <p>{compact ? paymentNotes.cart : paymentNotes.footer}</p>
    </section>
  );
}

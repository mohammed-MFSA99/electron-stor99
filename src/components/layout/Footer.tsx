import Image from "next/image";
import { MapPin, Phone } from "lucide-react";
import { contact, maintenance, phone } from "@/data/site-content";
import BankTransferStrip from "./BankTransferStrip";
import SocialLinks from "./SocialLinks";
import styles from "./Footer.module.css";

const links = [
  ["المنتجات", "#catalog"],
  ["مساعد المشاريع", "#ai-assembler"],
  ["الصيانة", "#maintenance"],
  ["الأسئلة الشائعة", "#faq"],
];

export default function Footer() {
  return (
    <>
      <div className={styles.payments}><div className="wrap"><BankTransferStrip /></div></div>
      <footer className={`band ${styles.footer}`}>
      <div className="wrap">
        <div className={styles.columns}>
          <div className={styles.brand}>
            <a href="#top" aria-label="إلكترون، الرئيسية">
              <Image src="/identity/wordmark-ivory.svg" alt="إلكترون" width={112} height={46} />
            </a>
            <p>إلكترون متجر للمكوّنات الإلكترونية في عدن وتريم. اختر قطعك أو ابدأ بفكرة مشروع، وأكمل طلبك عبر واتساب.</p>
            <SocialLinks whatsapp={contact} className={styles.social} />
          </div>
          <address className={styles.contact}>
            <h3>تواصل معنا</h3>
            <a href={`tel:${phone}`}><Phone size={17} aria-hidden="true" /><bdi dir="ltr">{phone}</bdi></a>
            <div className={styles.locations}>
              <MapPin size={17} aria-hidden="true" />
              <ul>{maintenance.branches.map(branch => <li key={branch}>{branch}</li>)}</ul>
            </div>
          </address>
          <nav className={styles.links} aria-label="أقسام المتجر في التذييل">
            <h3>أقسام المتجر</h3>
            {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          </nav>
        </div>
      </div>
    </footer>
    </>
  );
}

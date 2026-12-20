import BankAccounts from "./BankAccounts";
import Image from "next/image";
import { Heart, Mail, MapPin, Phone } from "lucide-react";
import { contact, maintenance, phone } from "@/data/site-content";
import SocialLinks from "./SocialLinks";
import FooterReveal from "./FooterReveal";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <FooterReveal className={styles.footer}>
      <div className="wrap">
        <div className={styles.columns}>
          <div className={styles.brand}>
            <a href="#top" aria-label="إلكترون، الرئيسية">
              <Image src="/identity/wordmark-ivory.svg" alt="إلكترون" width={112} height={46} />
            </a>
            <p>متجرك للمكوّنات الإلكترونية في اليمن. نساعدك في اختيار القطع وتجهيز مشروعك، من الفكرة إلى أول توصيلة.</p>
            <SocialLinks whatsapp={contact} className={styles.social} />
            <h3>طرق الدفع والتحويل</h3>
            <small><span className={styles.mouseHint}>اختر البنك لعرض رقم تجريبي.</span><span className={styles.touchHint}>اضغط على البنك لنسخ رقم تجريبي.</span> نرسل بيانات التحويل بعد تأكيد الطلب.</small>
            <BankAccounts />
          </div>
          <nav aria-label="روابط سريعة">
            <h3>روابط سريعة</h3>
            <a href="#top">الرئيسية</a>
            <a href="#catalog">المنتجات</a>
            <a href="#how">كيف يعمل إلكترون؟</a>
            <a href="#faq">الأسئلة الشائعة</a>
          </nav>
          <nav aria-label="خدماتنا">
            <h3>خدماتنا</h3>
            <a href="#ai-assembler">مساعد المشاريع</a>
            <a href="#maintenance">صيانة الإلكترونيات</a>
            <a href="#starter-kit">باقة البداية</a>
          </nav>
          <section>
            <h3>تواصل معنا</h3>
            <address className={styles.contact}>
              <a href={`tel:${phone}`}><Phone aria-hidden="true" /><span>هاتف المتجر<bdi dir="ltr">{phone}</bdi></span></a>
              <div><Mail aria-hidden="true" /><span>البريد الإلكتروني (تجريبي)<bdi dir="ltr">hello@elektron.example</bdi></span></div>
              {maintenance.branches.map(branch => {
                const [city, location] = branch.split(" · ");
                return <div key={branch}><MapPin aria-hidden="true" /><span>فرع {city}<bdi>{location}</bdi></span></div>;
              })}
            </address>
          </section>
        </div>
        <div className={styles.end}>
          <span>© {new Date().getFullYear()} إلكترون. جميع الحقوق محفوظة</span>
          <Heart size={16} fill="currentColor" aria-hidden="true" />
          <span>تصميم وتطوير المهندس / محمد فائز</span>
        </div>
      </div>
    </FooterReveal>
  );
}

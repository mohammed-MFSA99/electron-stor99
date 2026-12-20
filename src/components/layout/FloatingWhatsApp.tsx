import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { contact } from "@/data/site-content";

export default function FloatingWhatsApp() {
  return (
    <a
      className="floating bg-[#25D366] text-white hover:bg-[#1EBE5B] active:bg-[#199E4D] shadow-lg transition-colors duration-200"
      href={contact}
      aria-label="تواصل مع إلكترون عبر واتساب"
    >
      <WhatsAppIcon className="w-6 h-6 text-white" />
    </a>
  );
}

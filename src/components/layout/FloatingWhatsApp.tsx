import { MessageCircle } from "lucide-react";
import { contact } from "@/data/site-content";
export default function FloatingWhatsApp() {
  return <a className="floating" href={contact} aria-label="تواصل مع إلكترون عبر واتساب"><MessageCircle /></a>;
}

import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { maintenance, phone } from "@/data/site-content";
export default function MaintenanceSection() {
  return <section id="maintenance" className="band paper"><div className="wrap split"><div>
    <h2>{maintenance.title}</h2><p>{maintenance.description}</p><p>{maintenance.branches.join("　/　")}</p>
    <div className="actions"><a className="pill primary" href={maintenance.whatsapp}><MessageCircle size={20} />تواصل مع الصيانة</a><a dir="ltr" href={"tel:" + phone}>{phone}</a></div></div>
    <Image className="repair-photo" src="/identity/repair.webp" width={840} height={560} sizes="(max-width:720px) 90vw, 45vw" alt="فحص لوحة إلكترونية بمسبارَي قياس" />
  </div></section>;
}

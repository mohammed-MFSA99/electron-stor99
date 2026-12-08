import { Cpu, BatteryCharging, Waves, MessageCircle } from "lucide-react";
import { maintenance, phone } from "@/data/site-content";
export default function MaintenanceSection() {
  return <section id="maintenance" className="band paper"><div className="wrap split"><div>
    <h2>{maintenance.title}</h2><p>{maintenance.description}</p><p>{maintenance.branches.join("　/　")}</p>
    <div className="actions"><a className="pill primary" href={maintenance.whatsapp}><MessageCircle size={20} />اسأل عن الصيانة</a><a dir="ltr" href={"tel:" + phone}>{phone}</a></div></div>
    <div className="service-card card"><BatteryCharging /><span>شواحن البطاريات</span><Waves /><span>الإنفرترات</span><Cpu /><span>اللوحات الإلكترونية</span></div>
  </div></section>;
}

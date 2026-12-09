import Image from "next/image";
import { ArrowLeft } from "lucide-react";
export default function HeroSection() {
  return <section className="hero paper"><div className="wrap split">
    <div><h1>قطع متوافقة<br />لفكرة <em>مشروعك.</em></h1>
    <p className="lead">من أول لوحة تحكّم إلى آخر مقاومة. اختَر قطعك، وراجع توافقها وتكلفتها بالدولار قبل ما تطلب.</p>
    <div className="actions"><a href="#ai-assembler" className="pill primary">جمّع مشروعي <ArrowLeft size={20} /></a><a href="#catalog" className="pill outline">تصفّح القطع</a></div></div>
    <figure className="hero-frame"><Image src="/identity/bench.webp" alt="لوحات تحكّم وشاشة ولوحة تجارب على طاولة العمل" width={900} height={650} sizes="100vw" preload /></figure>
  </div></section>;
}
